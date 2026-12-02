
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  typedRoutes: true,
  transpilePackages: ["@react-pdf/renderer"],
  experimental: {
    agentFeedback: true,
    authInterrupts: true,
    typedEnv: true,
  },
  cacheComponents: true,
  partialPrefetching: true,
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "dqavicrkjiazrgldxmrh.supabase.co",
        pathname: "/storage/v1/object/public/avatars/**"
      }
    ]
  }
};

export default nextConfig;
