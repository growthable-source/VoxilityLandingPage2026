import type { NextConfig } from "next";
import {
  CAMPAIGN_ROBOTS_HEADER,
  NOINDEX_CAMPAIGN_PATHS,
} from "./src/lib/seoPolicy";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  images: {
    formats: ["image/avif", "image/webp"],
  },
  async headers() {
    return NOINDEX_CAMPAIGN_PATHS.map((path) => ({
      source: path,
      headers: [{ key: "X-Robots-Tag", value: CAMPAIGN_ROBOTS_HEADER }],
    }));
  },
};

export default nextConfig;
