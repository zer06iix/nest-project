import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  images: { unoptimized: true },
  devIndicators: false,
  transpilePackages: ['@rookteen/shared'],
}

export default nextConfig
