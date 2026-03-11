/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  images: {
    unoptimized: true,
  },
  basePath: '/aiopslab-landing',
  assetPrefix: '/aiopslab-landing/',
};

module.exports = nextConfig;
