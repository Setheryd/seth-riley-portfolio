const csp = [
  "default-src 'self'",
  "script-src 'self' 'unsafe-inline' https://va.vercel-scripts.com",
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob:",
  "font-src 'self'",
  "connect-src 'self' https://vitals.vercel-insights.com https://va.vercel-scripts.com",
  "worker-src 'self' blob:",
  "media-src 'self' blob:",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'none'",
].join("; ");

const securityHeaders = [
  { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains; preload" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), payment=()" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Content-Security-Policy", value: csp },
];

/** @type {import('next').NextConfig} */
const nextConfig = {
  async headers() {
    return [
      { source: "/:path*", headers: securityHeaders },
      { source: "/assets/:path*", headers: [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }] },
      { source: "/icons/:path*", headers: [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }] },
      { source: "/og.jpg", headers: [{ key: "Cache-Control", value: "public, max-age=86400" }] },
      { source: "/og.png", headers: [{ key: "Cache-Control", value: "public, max-age=86400" }] },
      { source: "/og-clean.jpg", headers: [{ key: "Cache-Control", value: "public, max-age=86400" }] },
      { source: "/og-cinematic.jpg", headers: [{ key: "Cache-Control", value: "public, max-age=86400" }] },
      { source: "/og-console.jpg", headers: [{ key: "Cache-Control", value: "public, max-age=86400" }] },
      { source: "/og-linkedin.jpg", headers: [{ key: "Cache-Control", value: "public, max-age=86400" }] },
    ];
  },
  async redirects() {
    return [
      {
        source: "/:path*",
        has: [{ type: "host", value: "www.seth-riley.com" }],
        destination: "https://seth-riley.com/:path*",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
