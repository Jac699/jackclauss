import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // One quality setting for every resized photo (Next only allows the ones listed here).
    qualities: [80],
    // Resized copies are cached for 31 days, so each size is only made once a month.
    minimumCacheTTL: 2678400,
  },
  // The old Installation page now lives inside Whole.
  async redirects() {
    return [{ source: "/work/work-4", destination: "/work/work-1", permanent: true }];
  },
};

export default nextConfig;
