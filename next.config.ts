import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
  basePath: "/setoizmas",
  assetPrefix: "/setoizmas",
};

export default nextConfig;
