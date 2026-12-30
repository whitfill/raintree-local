import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return ["ai-readiness-what-to-expect", "digital-visibility-assessment-what-to-expect"].map((slug) => ({
      source: `/blog/${slug}`,
      destination: "/#services",
      permanent: false,
    }));
  },
};

export default nextConfig;
