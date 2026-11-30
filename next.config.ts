import type { NextConfig } from "next";

/**
 * Static export: `npm run build` produces a self-contained `out/` folder
 * that works on any static hosting (including a custom .edu.kz domain).
 *
 * If the site is ever hosted in a sub-folder (e.g. https://example.kz/sad/),
 * set NEXT_PUBLIC_BASE_PATH=/sad before building.
 */
const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";

const nextConfig: NextConfig = {
  output: "export",
  basePath: basePath || undefined,
  trailingSlash: true,
  images: { unoptimized: true },
  poweredByHeader: false,
  reactStrictMode: true,
};

export default nextConfig;
