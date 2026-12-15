/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // Static export: the site has no server-side features, so it deploys as plain
  // files (Cloudflare Workers static assets, Netlify, etc.). Redirects live in
  // public/_redirects.
  output: "export",
  images: { unoptimized: true },
  poweredByHeader: false,
  compress: true,
  experimental: {
    optimizePackageImports: ["framer-motion", "lucide-react"],
  },
};

export default nextConfig;
