/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  // Emit /services/x/index.html so GitHub Pages serves clean URLs
  // (/services/x) instead of requiring the .html extension.
  trailingSlash: true,
  images: { unoptimized: true },
};
export default nextConfig;
