import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  transpilePackages: ['@ghanaflix/shared'],
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
