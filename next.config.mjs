/** @type {import('next').NextConfig} */
const nextConfig = {
  output: "export",   // 👈 This makes Next.js generate static HTML/JS
  eslint: {
    ignoreDuringBuilds: true,
  },
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    unoptimized: true, // 👈 Needed for static export
  },
};

export default nextConfig;
