import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  compiler: {
    // Ativa o transform SWC do styled-components (SSR + displayName em dev)
    styledComponents: true,
  },
};

export default nextConfig;
