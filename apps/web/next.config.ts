import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  transpilePackages: ['@passthemic/types', '@passthemic/shared'],
};

export default nextConfig;
