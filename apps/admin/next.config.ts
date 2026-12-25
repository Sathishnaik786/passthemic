import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  transpilePackages: ['@passthemic/types', '@passthemic/permissions'],
};

export default nextConfig;
