import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Allow the preview gateway's Host header during dev
  allowedDevOrigins: ["*"],
  devIndicators: false,
};

export default nextConfig;
