/**
 * Extracts the client IP from trusted Vercel proxy headers.
 * On Vercel, x-vercel-forwarded-for and x-real-ip are set by the edge
 * and cannot be spoofed by clients. Falls back to x-forwarded-for only locally.
 */
export function getClientIp(req: Request): string {
  const vercelForwarded = req.headers.get("x-vercel-forwarded-for");
  if (vercelForwarded) {
    const first = vercelForwarded.split(",")[0]?.trim();
    if (first) return first;
  }
  const realIp = req.headers.get("x-real-ip")?.trim();
  if (realIp) return realIp;

  if (process.env.VERCEL !== "1") {
    const forwarded = req.headers.get("x-forwarded-for");
    if (forwarded) {
      const first = forwarded.split(",")[0]?.trim();
      if (first) return first;
    }
  }
  return "unknown";
}
