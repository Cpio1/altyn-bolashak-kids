import type { NextConfig } from "next";

/**
 * Static export: `npm run build` produces a self-contained `out/` folder
 * that works on any static hosting.
 *
 * Base path (sub-folder hosting) comes from NEXT_PUBLIC_BASE_PATH:
 *  - GitHub Pages project site  https://cpio1.github.io/altyn-bolashak-kids/
 *      → "/altyn-bolashak-kids" (set automatically by .github/workflows/deploy.yml)
 *  - Custom domain (e.g. https://altynbolashak.edu.kz) or any host root
 *      → "" (empty) — the workflow detects this automatically.
 * CSS, JS and fonts are prefixed by Next.js; images/icons go through lib/assets.ts.
 */
function normalizeBasePath(value: string | undefined): string {
  const trimmed = (value ?? "").trim().replace(/\/+$/, "");
  if (!trimmed || trimmed === "/") return "";
  return trimmed.startsWith("/") ? trimmed : `/${trimmed}`;
}

const basePath = normalizeBasePath(process.env.NEXT_PUBLIC_BASE_PATH);

const nextConfig: NextConfig = {
  output: "export",
  basePath: basePath || undefined,
  // /about/ → /about/index.html — works on GitHub Pages and plain static hosts.
  trailingSlash: true,
  images: { unoptimized: true },
  // Inline the normalized value so client code (lib/assets.ts) uses exactly the same prefix.
  env: { NEXT_PUBLIC_BASE_PATH: basePath },
  poweredByHeader: false,
  reactStrictMode: true,
};

export default nextConfig;
