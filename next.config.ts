import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  images: {
    // Required list in Next.js 16. 75 = default, 80 for the lightbox.
    qualities: [75, 80],
    formats: ["image/avif", "image/webp"],
    minimumCacheTTL: 60 * 60 * 24 * 30,
  },
  // Keep the original catalog PDFs and source artwork out of the serverless bundle.
  outputFileTracingExcludes: {
    "*": ["./Catalogs/**", "./*.jpg", "./*.pdf", "./scripts/**"],
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  async headers() {
    return [
      {
        source: "/(gallery|covers|brand)/:path*",
        headers: [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }],
      },
    ];
  },
};

export default nextConfig;
