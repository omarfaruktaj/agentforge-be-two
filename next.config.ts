import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Build standalone for Docker and edge deployments
  output: "standalone",

  // Security: remove X-Powered-By header
  poweredByHeader: false,

  // React Compiler (stable in Next.js 16)
  reactCompiler: true,

  // Turbopack configuration
  turbopack: {},

  // Image optimization for common CDNs and services
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "avatars.githubusercontent.com",
        pathname: "/u/**",
      },
      {
        protocol: "https",
        hostname: "lh3.googleusercontent.com",
        pathname: "/a/**",
      },
      {
        protocol: "https",
        hostname: "cdn.jsdelivr.net",
        pathname: "/**",
      },
    ],
  },

  // Experimental optimizations
  experimental: {
    turbopackFileSystemCacheForDev: true,
  },
};

export default nextConfig;
