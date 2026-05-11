/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: '**', // Allow all external images (for YouTube thumbnail etc.)
      },
    ],
  },
}

module.exports = nextConfig