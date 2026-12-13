import type { NextConfig } from "next";

/**
 * The site is fully static, so it is exported to `out/` and served as static
 * assets by Cloudflare Workers (see wrangler.jsonc).
 *
 * Static export does not support Cache Components, Partial Prefetching or the
 * default image optimizer, so those are off and images are served as-is
 * (they are already sized for the page).
 */
const nextConfig: NextConfig = {
  output: "export",
  images: {
    unoptimized: true,
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
