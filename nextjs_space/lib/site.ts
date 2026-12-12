// Where the site lives. Served at root "/" on the custom domain https://adine.me.

/** "" at root (custom domain or development). Can be overridden via NEXT_PUBLIC_BASE_PATH. */
export const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH ?? '';

/** The public address, used for canonical tags, the sitemap, and social previews. */
export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ?? `https://adine.me${BASE_PATH}`;

/** Prefix a site-relative path ("/images/x.png", "/room/") with the base path. */
export function withBase(path: string): string {
  if (!path.startsWith('/') || path.startsWith('//')) return path;
  return `${BASE_PATH}${path}`;
}
