/**
 * Fails startup in production when the session secret is missing or too
 * short, instead of letting sessions fail (or weaken) at request time.
 */
export default defineNitroPlugin(() => {
  if (process.env.NODE_ENV !== "production") return;

  const config = useRuntimeConfig();
  const secret = config.appSecret as string | undefined;

  if (!secret || secret.length < 32) {
    throw new Error(
      "NUXT_APP_SECRET must be set to at least 32 characters in production.",
    );
  }
});
