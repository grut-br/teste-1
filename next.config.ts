import type { NextConfig } from "next";
import { runtimeSecurityHeaders } from "./src/config/security";

const isStaticBuild = process.env.BUILD_PROFILE === "static";

const nextConfig: NextConfig = {
  experimental: {
    turbopackPluginRuntimeStrategy: "workerThreads",
  },
  ...(isStaticBuild
    ? {
        output: "export",
        images: { unoptimized: true },
      }
    : {
        async headers() {
          return [{ source: "/(.*)", headers: runtimeSecurityHeaders }];
        },
      }),
};

export default nextConfig;
