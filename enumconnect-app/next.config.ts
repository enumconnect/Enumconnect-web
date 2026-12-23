import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  outputFileTracingIncludes: {
    "/api-docs/swagger-ui": ["./node_modules/swagger-ui-dist/swagger-ui-bundle.js"],
  },
};

export default nextConfig;
