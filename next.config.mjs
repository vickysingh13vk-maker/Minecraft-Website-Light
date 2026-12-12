/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  async redirects() {
    return ["/trade", "/quote/b2b", "/quote/b2c"].map((source) => ({
      source,
      destination: "/contact",
      permanent: false,
    }));
  },
  poweredByHeader: false,
  compress: true,
  experimental: {
    optimizePackageImports: ["framer-motion", "lucide-react"],
  },
};

export default nextConfig;
