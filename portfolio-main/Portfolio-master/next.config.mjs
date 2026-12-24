/**
 * Static export. The host runs `npm run build` and serves the `build` folder,
 * exactly as it did before, so vercel.json does not change:
 * - `distDir: 'build'` puts the export where the host looks for it.
 * - `trailingSlash` writes /about/index.html, so /about is served as a real
 *   file before the host's catch-all rewrite to /index.html applies.
 * @type {import('next').NextConfig}
 */
const nextConfig = {
  output: 'export',
  distDir: 'build',
  trailingSlash: true,
  reactStrictMode: true,
  poweredByHeader: false,
  images: { unoptimized: true },
};

export default nextConfig;
