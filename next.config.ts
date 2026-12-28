import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  async redirects() {
    return [
      // 예전에 안내했던 대체 경로 — 전용 페이지 /cards로 보낸다
      { source: "/category/credit-cards", destination: "/cards", permanent: true },
    ];
  },
};

export default nextConfig;
