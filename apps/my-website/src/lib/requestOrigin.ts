/**
 * Check that a browser request was sent by a page on the same host.
 *
 * Browsers always send Origin on POST requests. Comparing it with the requested host
 * works for the live site, preview deployments and local development without a list.
 */
export function isSameOriginRequest(request: Request): boolean {
  const origin = request.headers.get("origin");
  const host = request.headers.get("host");
  if (!origin || !host) return false;

  try {
    return new URL(origin).host === host;
  } catch {
    return false;
  }
}
