/**
 * Server-side proxy for the Scopus search API.
 */
export default defineEventHandler(async (event) => {
  const config = useRuntimeConfig();
  // Accept both names at runtime:
  //   KANDAGA_SCOPUS_API_KEY — same prefix as the other KANDAGA_* vars
  //   NUXT_SCOPUS_API_KEY    — Nuxt's runtime override for `scopusApiKey`
  const apiKey = (process.env.KANDAGA_SCOPUS_API_KEY ||
    config.scopusApiKey) as string | undefined;

  if (!apiKey) {
    throw createError({
      statusCode: 503,
      message: "Scopus is not configured",
    });
  }

  const { query, count = 12 } = getQuery(event);
  if (!query) {
    throw createError({ statusCode: 400, message: "Missing query" });
  }
  const resultCount = Math.min(Math.max(Number(count) || 12, 1), 25);

  try {
    return await $fetch("https://api.elsevier.com/content/search/scopus", {
      query: { query, count: resultCount, apiKey },
    });
  } catch (error: any) {
    // Upstream errors are logged server-side only.
    console.error("[scopus]", error?.message);
    throw createError({
      statusCode: error?.response?.status ?? 502,
      message: "Scopus search failed",
    });
  }
});
