import type { NextConfig } from "next";

const isDev = process.env.NODE_ENV === "development";

// hCaptcha is loaded by the contact form; it needs script, frame, style and connect.
const HCAPTCHA = "https://hcaptcha.com https://*.hcaptcha.com";

// 'unsafe-inline' is needed because every page is prerendered: nonces would
// force dynamic rendering, and Next inlines its own scripts in the HTML.
// Vercel Analytics is same-origin in production; only dev uses the CDN copy.
const csp = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline' ${HCAPTCHA}${isDev ? " 'unsafe-eval' https://va.vercel-scripts.com" : ""}`,
  `style-src 'self' 'unsafe-inline' ${HCAPTCHA}`,
  "img-src 'self' blob: data:",
  "font-src 'self'",
  `connect-src 'self' https://api.web3forms.com ${HCAPTCHA}${isDev ? " ws:" : ""}`,
  `frame-src ${HCAPTCHA}`,
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'none'",
].join("; ");

const nextConfig: NextConfig = {
  async redirects() {
    // The project list lives on the home page.
    return [{ source: "/projects", destination: "/#projects", permanent: false }];
  },
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          { key: "Content-Security-Policy", value: csp },
          { key: "X-Frame-Options", value: "DENY" },
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          {
            key: "Permissions-Policy",
            value: "camera=(), microphone=(), geolocation=(), browsing-topics=()",
          },
        ],
      },
    ];
  },
};

export default nextConfig;
