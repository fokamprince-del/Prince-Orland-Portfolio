import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  // Build autonome pour l'image Docker (voir Dockerfile)
  output: "standalone",
};

export default nextConfig;
