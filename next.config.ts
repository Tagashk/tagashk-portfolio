import type { NextConfig } from "next";

// The site is exported as plain HTML/CSS/JS (the `out` folder) so it can be
// uploaded to Hostinger. Static export does not support Cache Components or
// Partial Prefetching yet, so those options are left off.
const nextConfig: NextConfig = {
  output: "export",
  // Hostinger serves folders as /path/index.html
  trailingSlash: true,
  // No Next.js image server on static hosting; images are served as-is.
  images: { unoptimized: true },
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
