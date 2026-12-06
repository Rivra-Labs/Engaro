import type { NextConfig } from "next";

// En GitHub Pages el sitio vive en /<repo>/; el workflow define NEXT_PUBLIC_BASE_PATH.
const basePath = process.env.NEXT_PUBLIC_BASE_PATH || undefined;

const nextConfig: NextConfig = {
  // Demo estática para GitHub Pages: `next build` genera HTML plano en out/.
  // Cache Components y Partial Prefetching no son compatibles con output: "export".
  output: "export",
  basePath,
  trailingSlash: true, // GitHub Pages sirve /ruta/index.html
  images: { unoptimized: true }, // sin servidor no hay optimización de imágenes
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
