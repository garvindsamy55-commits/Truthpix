/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    domains: ['images.unsplash.com', 'truthpix.ai'],
    unoptimized: true
  }
};

module.exports = nextConfig;
