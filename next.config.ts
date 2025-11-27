/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'd1ayxb9ooonjts.cloudfront.net',
      },
    ],
  },
};

export default nextConfig;
