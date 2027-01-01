/**
 * Custom /_ipx handler (replaces @nuxt/image's built-in one — registering
 * this route makes the module skip its own handler).
 *
 * Why: Directus assets are no longer publicly readable. NuxtImg sources for
 * Directus files use the relative proxy path (/api/v1/directus/assets/<id>),
 * which IPX resolves through an ALIAS to the Directus base URL and fetches
 * server-side with the service token. The token and the (possibly internal)
 * Directus URL are read from runtime config at request time and are never
 * part of the client bundle.
 */
import { createIPX, createIPXH3Handler, ipxFSStorage, ipxHttpStorage } from "ipx";
import { existsSync } from "node:fs";
import { lazyEventHandler, useBase } from "h3";

const PROXY_ASSETS_BASE = "/api/v1/directus/assets";

export default lazyEventHandler(() => {
  const config = useRuntimeConfig();

  const directusBase = String(config.directusInternalUrl || config.directusUrl || "").replace(
    /\/+$/,
    "",
  );

  // Public dir candidates: the bundle location differs between dev
  // (server/handlers) and the built server (chunks depth varies), so probe
  // a few depths and keep the first that exists.
  const publicDir =
    ["../../public", "../../../public", "../../../../public"]
      .map((dir) => new URL(dir, import.meta.url).pathname)
      .find((dir) => existsSync(dir)) ?? "../../public";

  const httpDomains: string[] = [];
  if (directusBase) {
    try {
      httpDomains.push(new URL(directusBase).host);
    } catch {
      // Unparseable base URL — no http storage then.
    }
  }

  const ipx = createIPX({
    storage: ipxFSStorage({ dir: [publicDir] }),
    ...(httpDomains.length
      ? {
          httpStorage: ipxHttpStorage({
            domains: httpDomains,
            fetchOptions: {
              headers: { authorization: `Bearer ${config.directusAuthToken}` },
            },
          }),
          alias: {
            [PROXY_ASSETS_BASE]: `${directusBase}/assets`,
          },
        }
      : {}),
  });

  return useBase("/_ipx", createIPXH3Handler(ipx));
});
