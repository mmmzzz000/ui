import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  transpilePackages: ['@mzui/ui'],
  webpack(config) {
    config.resolve.extensionAlias = {
      '.js': ['.ts', '.js'],
    }
    return config
  },
}

export default nextConfig
