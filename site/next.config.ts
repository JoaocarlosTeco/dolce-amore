import type { NextConfig } from "next";

// Exportação estática: o site vira HTML/CSS/JS em `out/` e é servido como
// arquivos estáticos (GitHub Pages ou Cloudflare). Cache Components e Partial Prefetching
// ainda não funcionam com `output: "export"`, por isso ficam desligados.
// No GitHub Pages o site fica em /<repo>/ (NEXT_PUBLIC_BASE_PATH=/dolce-amore).
// Com domínio próprio ou no Cloudflare, deixe a variável vazia.
const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

const nextConfig: NextConfig = {
  output: "export",
  basePath,
  trailingSlash: true,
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
