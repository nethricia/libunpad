/**
 * Simple in-memory rate limiter for sensitive endpoints.
 *
 * Protects login, form submissions and the public proxies from abuse.
 * Note: state is per-process; for multi-instance deployments back this with
 * Redis or an edge limiter.
 */
type Bucket = { count: number; resetAt: number };

const buckets = new Map<string, Bucket>();

/** path prefix -> [max requests, window in ms] */
const LIMITS: Array<[string, number, number]> = [
  ["/api/auth/callback", 20, 60_000],
  ["/api/auth/signin", 20, 60_000],
  ["/api/v1/kontak", 5, 60_000],
  ["/api/v1/visitor", 30, 60_000],
  ["/api/v1/digital-collections", 120, 60_000],
  ["/api/v1/koleksi/pustaka", 120, 60_000],
  ["/api/v1/units", 60, 60_000],
  ["/api/v1/scopus", 30, 60_000],
  // Generous ceiling: every SSR render fans out several Directus reads, while
  // writes, uploads and logins have their own tighter buckets below.
  ["/api/v1/directus", 600, 60_000],
];

const getClientIp = (event: any) => {
  const forwarded = getHeader(event, "x-forwarded-for");
  if (forwarded) return forwarded.split(",")[0]!.trim();
  return getHeader(event, "x-real-ip") || event.node.req.socket?.remoteAddress || "unknown";
};

/** SSR's internal fetches share no client IP — limiting them throttles the whole site. */
const isInternalCall = (ip: string) =>
  ip === "unknown" ||
  ip === "::1" ||
  ip === "127.0.0.1" ||
  ip.startsWith("::ffff:127.");

export default defineEventHandler((event) => {
  const path = event.path || "";

  const rule = LIMITS.find(([prefix]) => path.startsWith(prefix));
  if (!rule) return;

  const [, max, windowMs] = rule;
  const ip = getClientIp(event);
  if (isInternalCall(ip)) return;

  // Fine-grained buckets under the Directus proxy: reads, row writes,
  // uploads and login attempts each get their own allowance.
  let bucketName = rule[0];
  let limit = max;
  if (path.startsWith("/api/v1/directus")) {
    if (path.startsWith("/api/v1/directus/auth/")) {
      bucketName = "/api/v1/directus/auth";
      limit = 10;
    } else if (path.startsWith("/api/v1/directus/files")) {
      bucketName = "/api/v1/directus/files";
      limit = 12;
    } else if (event.method !== "GET" && event.method !== "HEAD") {
      bucketName = "/api/v1/directus/write";
      limit = 60;
    }
  }

  const key = `${ip}:${bucketName}`;
  const now = Date.now();
  const bucket = buckets.get(key);

  if (!bucket || bucket.resetAt <= now) {
    buckets.set(key, { count: 1, resetAt: now + windowMs });
    return;
  }

  bucket.count += 1;
  if (bucket.count > limit) {
    setHeader(event, "Retry-After", Math.ceil((bucket.resetAt - now) / 1000));
    throw createError({
      statusCode: 429,
      message: "Terlalu banyak permintaan. Silakan coba lagi nanti.",
    });
  }

  // Opportunistic cleanup so the map cannot grow without bound.
  if (buckets.size > 5000) {
    for (const [k, v] of buckets) {
      if (v.resetAt <= now) buckets.delete(k);
    }
  }
});
