const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";

/** Prefixes local files from /public with the optional base path (sub-folder hosting). */
export function assetPath(src: string) {
  if (/^(https?:)?\/\//.test(src) || src.startsWith("data:")) return src;
  return `${basePath}${src.startsWith("/") ? src : `/${src}`}`;
}

/** External links open in a new tab; local PDFs too. */
export function isExternal(href: string) {
  return /^https?:\/\//.test(href);
}
