import {
  createDirectus,
  rest,
  readItem,
  readItems,
  createItem,
  updateItem,
  deleteItem,
  uploadFiles,
} from "@directus/sdk";

/**
 * Directus client for the browser.
 *
 * Points at the server proxy (/api/v1/directus). Logged-in staff requests
 * carry their Directus token; anonymous requests carry none.
 *
 * `useRequestFetch()` is used instead of the global `$fetch` so cookies are
 * forwarded during SSR; without it, authenticated reads 401 while
 * server-rendering.
 */
export default defineNuxtPlugin(() => {
  const requestUrl = useRequestURL();
  const baseUrl = new URL("/api/v1/directus", requestUrl.origin).toString();
  const requestFetch = useRequestFetch();
  const publicConfig = useRuntimeConfig().public;
  const cookieName =
    (publicConfig.directus as { cookieNameToken?: string } | undefined)
      ?.cookieNameToken ?? "directus_token";
  const token = useCookie<string | null>(cookieName);

  const fetchWithStaffToken: typeof globalThis.fetch = (input, init) => {
    const headers = new Headers(init?.headers);
    if (token.value) {
      headers.set("authorization", `Bearer ${token.value}`);
    }
    return requestFetch(input as RequestInfo, { ...init, headers });
  };

  const directus = createDirectus(baseUrl, {
    globals: { fetch: fetchWithStaffToken as unknown as typeof globalThis.fetch },
  }).with(rest());

  return {
    provide: {
      directus,
      readItem,
      readItems,
      createItem,
      updateItem,
      deleteItem,
      uploadFiles,
    },
  };
});
