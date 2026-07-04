import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* Use the src/ directory for app code alongside the app/ API routes */
  reactStrictMode: true,

  /* Allow external image domains if needed */
  images: {
    remotePatterns: [],
  },

  /* Environment variables that must be set at build time */
  serverExternalPackages: ["mongoose", "bcryptjs"],
};

export default nextConfig;
