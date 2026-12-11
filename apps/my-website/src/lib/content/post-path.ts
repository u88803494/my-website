/**
 * The canonical path for a post, e.g. "/blog/前端中階-gulp".
 *
 * Every caller that needs a link to a post — <Link href>, canonical,
 * JSON-LD's @id, sitemap, the resume page's article cards — must encode a CJK
 * slug identically, or Google sees two different URLs for the same page and a
 * plain <Link> silently relies on the browser to encode it for you.
 * Centralizing here means a slug only gets encoded once, in one place.
 *
 * Kept in its own module (no Velite import) so it can be used from code that
 * is unit-tested without the generated content.
 */
export function getPostPath(post: { slug: string }): string {
  return `/blog/${encodeURIComponent(post.slug)}`;
}
