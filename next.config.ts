import path from 'path';
import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      { protocol: 'https', hostname: 'alluvipharmacy.co.uk', pathname: '/**' },
      { protocol: 'https', hostname: 'api.ukpeptides.com', pathname: '/**' },
      { protocol: 'https', hostname: 'growthguys.is', pathname: '/**' },
      { protocol: 'https', hostname: 'images.unsplash.com', pathname: '/**' },
      { protocol: 'https', hostname: 'peptidelabuk.co.uk', pathname: '/**' },
      { protocol: 'https', hostname: 'reta-lab.co.uk', pathname: '/**' },
      { protocol: 'https', hostname: 'picsum.photos', pathname: '/**' },
    ],
  },
  webpack: (config) => {
    config.resolve.alias = {
      ...config.resolve.alias,
      '@': path.resolve(process.cwd()),
    };
    return config;
  },
};

export default nextConfig;

