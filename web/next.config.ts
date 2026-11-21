import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  // dymek „N” w rogu przy npm run dev zasłaniał ikonę telefonu w dolnym pasku
  devIndicators: false,
};

export default nextConfig;
