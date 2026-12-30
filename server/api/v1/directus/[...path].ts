/** Methods that carry a request body. */
const BODY_METHODS = new Set(["POST", "PUT", "PATCH"]);

/** Largest request body the proxy forwards (Directus file uploads). */
const MAX_BODY_BYTES = 25 * 1024 * 1024;

/** Largest JSON body accepted for validated row updates. */
const MAX_PATCH_BYTES = 64 * 1024;

/**
 * Directus endpoints that this proxy does not expose. Directus is
 * administered directly on its own origin, not through the public site.
 */
const SYSTEM_SEGMENTS = new Set([
  "access",
  "activity",
  "collections",
  "comments",
  "extensions",
  "fields",
  "flows",
  "folders",
  "graphql",
  "mail",
  "notifications",
  "operations",
  "panels",
  "permissions",
  "policies",
  "presets",
  "relations",
  "revisions",
  "roles",
  "schema",
  "server",
  "settings",
  "shares",
  "translations",
  "utils",
  "versions",
  "webhooks",
]);

/** Collections the public site may create rows in. */
const PUBLIC_CREATE = new Set([
  "data_kunjungan",
  "data_kunjungan_panduan_libtour",
  "data_keanggotaan",
  "data_komplain",
  "list_peminjaman_loker",
  "log_dspace_items",
  "peminjaman_ruangan",
  "pengajuan_kelas_literasi_informasi",
  "pengajuan_pemeriksaan_turnitin",
  "pengajuan_surat_bebas_pustaka",
  "survey_kunjungan",
]);

/** Collections the public site may update rows in, and the writable fields. */
const PUBLIC_UPDATE: Record<string, Set<string>> = {
  list_kesediaan_loker: new Set(["status_loker", "npm_peminjam", "nama_peminjam"]),
  log_dspace_items: new Set(["submitted"]),
  piket_layanan: new Set(["jumlah_kunjungan"]),
};

/** /auth/<action> actions used by the staff login flow. */
const PUBLIC_AUTH_ACTIONS = new Set(["login", "logout", "refresh"]);

/**
 * The only user fields served through the proxy.
 * `nomor_induk` (NIP) is included because it is printed on public letters
 * (surat bebas pustaka / turnitin).
 */
const USER_FIELDS = ["id", "first_name", "last_name", "nomor_induk", "avatar"];

/** Folders anonymous (SSO) uploads may target, per pengajuan flow. */
const ANON_UPLOAD_FOLDERS = new Set([
  "33D4C963-CF03-4883-A724-B93E0C1183D0", // pemeriksaan turnitin
  "AD0865F0-F6A3-4F62-8551-FE52625C7308", // peminjaman ruangan
]);

/** Extensions anonymous uploads may carry (never executable content). */
const ANON_UPLOAD_EXTENSIONS = new Set([
  "pdf",
  "doc",
  "docx",
  "jpg",
  "jpeg",
  "png",
]);

/**
 * Private folders — files in these are never served to anonymous callers
 * (student submissions for turnitin checks / room borrowing requests). Files
 * in the root or any other folder are treated as public site assets.
 */
const PRIVATE_ASSET_FOLDERS = new Set([
  "33d4c963-cf03-4883-a724-b93e0c1183d0", // pemeriksaan turnitin
  "ad0865f0-f6a3-4f62-8551-fe52625c7308", // peminjaman ruangan
]);

/**
 * Directus proxy.
 *
 * Public traffic uses the service token, restricted to the allow-lists above.
 * Requests that carry a caller's own Directus token (staff sessions) are
 * forwarded as-is, so Directus applies that user's permissions. The token
 * itself stays in the server environment.
 */
export default defineEventHandler(async (event) => {
  const config = useRuntimeConfig();
  // Prefer the server-only origin address when configured: proxying uploads
  // through the public (Cloudflare) URL hairpins the request and is subject to
  // Cloudflare's body-size/timeout limits.
  const directusUrl = (
    (config.directusInternalUrl as string | undefined) ||
    (config.directusUrl as string | undefined)
  )?.replace(/\/$/, "");
  const serviceToken = config.directusAuthToken as string | undefined;

  if (!directusUrl || !serviceToken) {
    throw createError({
      statusCode: 503,
      message: "Directus is not configured",
    });
  }

  const path = (getRouterParam(event, "path") ?? "").replace(/^\/+/, "");
  if (!path) {
    throw createError({ statusCode: 404, message: "Not found" });
  }

  const requestUrl = getRequestURL(event);

  let segments: string[];
  try {
    segments = path.split("/").map((segment) => decodeURIComponent(segment));
  } catch {
    throw createError({ statusCode: 400, message: "Invalid path" });
  }
  if (segments.some((segment) => segment === "." || segment === "..")) {
    throw createError({ statusCode: 403, message: "Forbidden" });
  }

  const top = segments[0].toLowerCase();
  const sub = segments[1] ?? "";
  const clientAuth = getHeader(event, "authorization");

  // 1) System endpoints stay off the proxy for every caller.
  if (SYSTEM_SEGMENTS.has(top)) {
    throw createError({ statusCode: 403, message: "Forbidden" });
  }
  if (top === "items" && sub.toLowerCase().startsWith("directus_")) {
    throw createError({ statusCode: 403, message: "Forbidden" });
  }
  if (top === "users" && event.method !== "GET") {
    throw createError({ statusCode: 403, message: "Forbidden" });
  }

  // 2) Requests without their own token use the service token and the
  //    allow-lists above. Requests with a token are forwarded unchanged.
  let validatedBody: string | undefined;
  let validatedMultipart:
    | Awaited<ReturnType<typeof readMultipartFormData>>
    | undefined;


  if (!clientAuth) {
    const forbidden = () =>
      createError({ statusCode: 403, message: "Forbidden" });

    if (top === "users") {
      if (event.method === "GET" && sub.toLowerCase() === "me") {
        throw createError({ statusCode: 401, message: "Unauthorized" });
      }
      if (event.method !== "GET" || (sub && segments.length > 2)) {
        throw forbidden();
      }
      // Serve only the whitelisted fields, regardless of what was requested.
      // Directus accepts `fields`, `fields[]` and `fields[0]` forms, so strip
      // every variant before applying the whitelist — otherwise `fields[]`
      // would bypass the check and expose arbitrary user columns.
      const requestedFields: string[] = [];
      for (const key of [...requestUrl.searchParams.keys()]) {
        if (!key.toLowerCase().startsWith("fields")) continue;
        requestedFields.push(...requestUrl.searchParams.getAll(key));
        requestUrl.searchParams.delete(key);
      }
      const normalizedFields = requestedFields
        .flatMap((value) => value.split(","))
        .map((field) => field.trim())
        .filter(Boolean);
      if (normalizedFields.some((field) => !USER_FIELDS.includes(field))) {
        throw forbidden();
      }
      requestUrl.searchParams.set("fields", USER_FIELDS.join(","));
    } else if (top === "files") {
      // Uploads are only allowed for authenticated SSO users. Without this,
      // anyone on the internet could POST /files and have it executed with
      // the service token's privileges (this was exploited on 2026-12-30).
      const session = await getUserSession(event);
      if (!session?.user) {
        throw createError({ statusCode: 401, message: "Unauthorized" });
      }
      if (event.method !== "POST" || sub) throw forbidden();

      // Sanitize the multipart body: the folder must be one of the fixed
      // pengajuan folders, and any client-supplied storage metadata fields
      // (filename_disk etc. — a path-traversal vector in Directus's local
      // driver) are stripped before forwarding.
      const contentType = getHeader(event, "content-type") ?? "";
      if (!contentType.startsWith("multipart/form-data")) {
        throw createError({ statusCode: 400, message: "Invalid upload" });
      }
      const form = await readMultipartFormData(event);
      if (!form?.length) {
        throw createError({ statusCode: 400, message: "Invalid upload" });
      }
      const forwarded: typeof form = [];
      let folderOk = false;
      let hasFile = false;
      for (const part of form) {
        const name = part.name ?? "";
        if (name === "folder") {
          const id = part.data.toString().trim();
          if (!ANON_UPLOAD_FOLDERS.has(id)) throw forbidden();
          folderOk = true;
          forwarded.push(part);
        } else if (name === "file") {
          // Enforce the extension allow-list on the client-sent filename.
          const filename = part.filename ?? "";
          const ext = filename.split(".").pop()?.toLowerCase() ?? "";
          if (!ANON_UPLOAD_EXTENSIONS.has(ext)) throw forbidden();
          hasFile = true;
          forwarded.push(part);
        }
        // Any other field (filename_disk, storage, title, …) is dropped.
      }
      if (!folderOk || !hasFile) {
        throw createError({ statusCode: 400, message: "Invalid upload" });
      }
      // Rebuild the multipart body from only the sanitized parts so
      // attacker-supplied framing/boundaries are never forwarded.
      validatedMultipart = forwarded;
      // Drop the original content-type (boundary) so fetch re-frames it.
      delete event.node.req.headers["content-type"];
    } else if (top === "assets") {
      if (event.method !== "GET" && event.method !== "HEAD") throw forbidden();
      if (segments.length !== 2 || !segments[1]) {
        throw forbidden();
      }
      // The id must look like a UUID (Directus file keys are UUIDs). Anything
      // else — traversal, query-ish segments — is rejected outright.
      const assetId = segments[1];
      if (
        !/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(
          assetId,
        )
      ) {
        throw forbidden();
      }
      // Resolve the file's folder with the service token and reject files in
      // private folders (student submissions etc.). Public assets live in the
      // root or public folders; everything else is unreachable anonymously.
      const fileId = assetId.toLowerCase();
      const fileRow = await $fetch<{ folder: string | null }>(
        `${directusUrl}/files/${fileId}`,
        {
          headers: { authorization: `Bearer ${serviceToken}` },
          query: { fields: "folder" },
        },
      ).catch(() => null);
      if (!fileRow) throw forbidden();
      const folderId = fileRow.folder?.toLowerCase() ?? null;
      if (folderId && PRIVATE_ASSET_FOLDERS.has(folderId)) {
        throw forbidden();
      }
    } else if (top === "auth") {
      if (
        event.method !== "POST" ||
        !PUBLIC_AUTH_ACTIONS.has(sub.toLowerCase())
      ) {
        throw forbidden();
      }
    } else if (top === "items") {
      const collection = sub.toLowerCase();
      if (!collection) {
        throw createError({ statusCode: 404, message: "Not found" });
      }
      if (event.method === "PATCH") {
        const writable = PUBLIC_UPDATE[collection];
        if (!writable) throw forbidden();

        // Updates are validated field-by-field before forwarding.
        const raw = await readRawBody(event);
        if (!raw || raw.length > MAX_PATCH_BYTES) {
          throw createError({ statusCode: 400, message: "Invalid body" });
        }
        let parsed: Record<string, unknown>;
        try {
          parsed = JSON.parse(raw);
        } catch {
          throw createError({ statusCode: 400, message: "Invalid body" });
        }
        const keys = Object.keys(parsed ?? {});
        if (!keys.length || keys.some((key) => !writable.has(key))) {
          throw forbidden();
        }
        validatedBody = JSON.stringify(parsed);
      } else if (
        event.method !== "GET" &&
        event.method !== "HEAD" &&
        !(event.method === "POST" && PUBLIC_CREATE.has(collection))
      ) {
        throw forbidden();
      }
    } else {
      throw forbidden();
    }
  }

  // Rebuild the target URL from the raw query string (h3's getQuery would
  // parse JSON-looking values such as `filter` into objects and drop them).
  const target = new URL(`${directusUrl}/${path}`);
  requestUrl.searchParams.forEach((value, key) => {
    target.searchParams.append(key, value);
  });

  // Uploads (multipart/form-data) can be large PDFs. Buffering them with
  // readRawBody doubles memory use (body + fetch copy) and, worse, leaves the
  // original Content-Length header pointing at a body that may no longer match
  // — undici then aborts the upstream request and the proxy surfaces a 502.
  //
  // Stream the body straight through instead and drop the framing headers so
  // fetch frames the request itself. Validated PATCH bodies are forwarded
  // from the parsed copy instead.
  if (BODY_METHODS.has(event.method)) {
    const contentLength = Number(getHeader(event, "content-length") ?? 0);
    if (contentLength > MAX_BODY_BYTES) {
      throw createError({ statusCode: 413, message: "Payload too large" });
    }
    // When the body is replaced (validated PATCH JSON or rebuilt multipart),
    // the original framing headers no longer match — undici rejects the
    // request with UND_ERR_INVALID_ARG unless they are dropped so fetch
    // re-frames it.
    delete event.node.req.headers["content-length"];
    delete event.node.req.headers["transfer-encoding"];
  }

  try {
    if (validatedBody !== undefined) {
      // Validated JSON body (PATCH field whitelist) — forwarded from the
      // sanitized copy rather than the raw stream.
      const upstream = await fetchWithEvent(event, target.toString(), {
        method: event.method,
        headers: {
          authorization: `Bearer ${serviceToken}`,
          "content-type": "application/json",
        },
        body: validatedBody,
      });
      return upstream;
    }
    if (validatedMultipart) {
      // Rebuild the sanitized multipart body. Directus reads the filename for
      // the download name; `filename_disk` is generated server-side, so the
      // traversal payloads the attacker sent can no longer influence storage.
      const outbound = new FormData();
      for (const part of validatedMultipart) {
        if (part.name === "file") {
          const type =
            part.type ||
            (part.filename?.toLowerCase().endsWith(".pdf")
              ? "application/pdf"
              : "application/octet-stream");
          outbound.append(
            part.name,
            new Blob([new Uint8Array(part.data)], { type }),
            part.filename ?? "file",
          );
        } else {
          outbound.append(part.name ?? "folder", part.data.toString());
        }
      }
      // Use the event-bound $fetch: it handles undici's duplex/streaming
      // requirements for multipart bodies and propagates upstream status
      // codes instead of turning network errors into opaque failures.
      return await event.$fetch(target.toString(), {
        method: event.method,
        headers: { authorization: `Bearer ${serviceToken}` },
        body: outbound,
        ignoreResponseError: true,
      });
    }
    return await proxyRequest(event, target.toString(), {
      headers: {
        authorization: clientAuth || `Bearer ${serviceToken}`,
      },
      streamRequest: true,
    });
  } catch (error: any) {
    // The thrown H3 error hides the real network error inside `cause`.
    const cause = error?.cause ?? error;
    console.error(
      "[directus-proxy] %s %s failed: %s (%s)",
      event.method,
      path,
      cause?.message ?? error?.message,
      cause?.code ?? cause?.errno ?? cause?.name ?? "unknown",
    );
    throw createError({
      statusCode: cause?.response?.status ?? error?.response?.status ?? 502,
      message: "Upstream request failed",
    });
  }
});
