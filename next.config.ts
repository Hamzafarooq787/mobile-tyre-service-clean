import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async headers() {
    return [
      "/ads/melis/:name.webp",
      "/ads/melis/:name.avif",
      "/ads/melis/:name.jpg",
      "/ads/melis/icons/:name.png",
      "/ads/melis/icons/:name.ico",
      "/ads/melis/icons/:name.webmanifest",
    ].map((source) => ({
      source,
      headers: [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }],
    }));
  },
  async redirects() {
    return [
      { source: "/puncture-repair", destination: "/mobile-tyre-fitting", statusCode: 301 },
      { source: "/ads/melis/puncture-repair.html", destination: "/mobile-tyre-fitting", statusCode: 301 },
    ];
  },
  // Keep the Google Ads landing page separate from the existing website layout.
  async rewrites() {
    return [
      { source: "/mobile-tyre-fitting", destination: "/ads/melis/index.html" },
      { source: "/emergency-tyre-fitting", destination: "/ads/melis/emergency-tyre-fitting.html" },
      { source: "/mobile-tyre-replacement", destination: "/ads/melis/mobile-tyre-replacement.html" },
      { source: "/tyre-fitting-at-home", destination: "/ads/melis/tyre-fitting-at-home.html" },
      { source: "/mobile-tyres-near-me", destination: "/ads/melis/mobile-tyres-near-me.html" },
      { source: "/run-flat-tyres", destination: "/ads/melis/run-flat-tyres.html" },
      { source: "/mobile-tyre-fitter-near-me", destination: "/ads/melis/mobile-tyre-fitter-near-me.html" },
      { source: "/mobile-tyre-company", destination: "/ads/melis/mobile-tyre-company.html" },
      { source: "/tyres-fitted-at-home", destination: "/ads/melis/tyres-fitted-at-home.html" },
      { source: "/same-day-mobile-tyre-fitting", destination: "/ads/melis/same-day-mobile-tyre-fitting.html" },
      { source: "/emergency-tyre-call-out", destination: "/ads/melis/emergency-tyre-call-out.html" },
      { source: "/mobile-tyre-fitting-leeds", destination: "/ads/melis/mobile-tyre-fitting-leeds.html" },
      { source: "/mobile-tyre-fitting-birmingham", destination: "/ads/melis/mobile-tyre-fitting-birmingham.html" },
      { source: "/mobile-tyre-fitting-liverpool", destination: "/ads/melis/mobile-tyre-fitting-liverpool.html" },
      { source: "/mobile-tyre-fitting-sheffield", destination: "/ads/melis/mobile-tyre-fitting-sheffield.html" },
      { source: "/mobile-tyre-fitting-nottingham", destination: "/ads/melis/mobile-tyre-fitting-nottingham.html" },
      { source: "/privacy-policy", destination: "/ads/melis/privacy-policy.html" },
      { source: "/terms-and-conditions", destination: "/ads/melis/terms-and-conditions.html" },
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
