import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Keep the Google Ads landing page separate from the existing website layout.
  async rewrites() {
    return [
      { source: "/mobile-tyre-fitting", destination: "/ads/melis/index.html" },
      { source: "/emergency-tyre-fitting", destination: "/ads/melis/emergency-tyre-fitting.html" },
      { source: "/puncture-repair", destination: "/ads/melis/puncture-repair.html" },
      { source: "/mobile-tyre-replacement", destination: "/ads/melis/mobile-tyre-replacement.html" },
      { source: "/tyre-fitting-at-home", destination: "/ads/melis/tyre-fitting-at-home.html" },
      { source: "/mobile-tyres-near-me", destination: "/ads/melis/mobile-tyres-near-me.html" },
      { source: "/run-flat-tyres", destination: "/ads/melis/run-flat-tyres.html" },
    ];
  },
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'hebbkx1anhila5yf.public.blob.vercel-storage.com',
      },
    ],
  },
};

export default nextConfig;
