import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // Photos are resized ahead of time by scripts/make-sizes.mjs (high-quality JPEG);
    // this just points each size at the right file.
    loader: "custom",
    loaderFile: "./lib/imageLoader.ts",
    deviceSizes: [800, 1200, 1800, 2400],
    imageSizes: [400],
  },
  // The old Installation page now lives inside Whole.
  async redirects() {
    return [{ source: "/work/work-4", destination: "/work/work-1", permanent: true }];
  },
};

export default nextConfig;
