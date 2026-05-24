import type { NextConfig } from "next";

const securityHeaders = [
  {
    key: "X-Frame-Options",
    value: "DENY",
  },
  {
    key: "X-Content-Type-Options",
    value: "nosniff",
  },
  {
    key: "X-XSS-Protection",
    value: "1; mode=block",
  },
  {
    key: "Referrer-Policy",
    value: "strict-origin-when-cross-origin",
  },
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=()",
  },
  {
    key: "Strict-Transport-Security",
    value: "max-age=63072000; includeSubDomains; preload",
  },
];

const nextConfig: NextConfig = {
  images: {
    formats: ["image/avif", "image/webp"],
    remotePatterns: [
      {
        protocol: "https",
        hostname: "www.debtdefend.app",
      },
    ],
  },

  async headers() {
    return [
      {
        source: "/(.*)",
        headers: securityHeaders,
      },
    ];
  },

  async redirects() {
    return [
      {
        source: "/debtdefend",
        destination: "/",
        permanent: true,
      },
      {
        source: "/debt-defend",
        destination: "/",
        permanent: true,
      },
      {
        source: "/letter",
        destination: "/defend",
        permanent: true,
      },
      {
        source: "/letters",
        destination: "/defend",
        permanent: true,
      },
      {
        source: "/generate",
        destination: "/defend",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
