const isDev = process.env.NODE_ENV !== "production";

// Inline scripts are allowed because Next.js bootstraps with them; a nonce-based
// policy would force every page to render per request instead of being static.
const contentSecurityPolicy = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline'${isDev ? " 'unsafe-eval'" : ""}`,
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob:",
  "font-src 'self'",
  `connect-src 'self'${isDev ? " ws:" : ""}`,
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'none'",
  ...(isDev ? [] : ["upgrade-insecure-requests"]),
].join("; ");

const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
  { key: "Cross-Origin-Opener-Policy", value: "same-origin" },
];

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  images: {
    formats: ["image/avif", "image/webp"],
  },
  async headers() {
    return [
      { source: "/:path*", headers: securityHeaders },
      // The policy is not applied to PDFs, so the browser's PDF viewer keeps working.
      {
        source: "/((?!.*\\.pdf$).*)",
        headers: [{ key: "Content-Security-Policy", value: contentSecurityPolicy }],
      },
      // The CV carries a phone number: anyone can open it, search engines should not list it.
      { source: "/cv.pdf", headers: [{ key: "X-Robots-Tag", value: "noindex" }] },
    ];
  },
  async redirects() {
    return [
      { source: "/igr", destination: "/writing/states-that-pay", permanent: true },
      { source: "/cv-general.pdf", destination: "/cv.pdf", permanent: true },
      { source: "/cv-igr.pdf", destination: "/cv.pdf", permanent: true },
      { source: "/essays/into-the-wild.pdf", destination: "/writing/into-the-wild.pdf", permanent: true },
      { source: "/writings/into-the-wild.pdf", destination: "/writing/into-the-wild.pdf", permanent: true },
      // These pages return with the full site, so the redirects are temporary.
      { source: "/personal", destination: "/", permanent: false },
      { source: "/work/:path*", destination: "/", permanent: false },
    ];
  },
};

export default nextConfig;
