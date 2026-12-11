import type { NextConfig } from 'next';
import { withSerwist } from '@serwist/turbopack';
import createNextIntlPlugin from 'next-intl/plugin';
import createMDX from '@next/mdx';

const withNextIntl = createNextIntlPlugin('./lib/i18n/request.ts');
const allowedDevOrigins = Array.from(
  new Set([
    '192.168.110.109',
    ...(process.env.NEXT_ALLOWED_DEV_ORIGINS?.split(',')
      .map((origin) => origin.trim())
      .filter(Boolean) ?? []),
  ])
);

// 配置 MDX
const withMDX = createMDX({
  options: {
    remarkPlugins: [],
    rehypePlugins: [],
  },
});

const nextConfig: NextConfig = {
  // 仓库维护自己的 AGENTS.md，开发启动时不追加框架生成的段落。
  agentRules: false,
  reactStrictMode: true,
  allowedDevOrigins,
  // 支持 .mdx 文件扩展名
  pageExtensions: ['js', 'jsx', 'mdx', 'ts', 'tsx'],
  // experimental features
  experimental: {
    agentUpgrade: false,
    // enable progressive page rendering (PPR) - requires canary version
    // ppr: 'incremental',
    // enable React compiler
    // reactCompiler: true,
    // enable LightningCSS
    // useLightningcss: true,  // can not work with postcss
    // enable CSS code splitting
    cssChunking: true,
    // optimize common package imports
    optimizePackageImports: ['react', 'react-dom', 'lucide-react', 'next-intl', 'zustand', 'tailwind-merge', 'class-variance-authority'],
  },
  async rewrites() {
    const origin = process.env.COMMUNITY_API_ORIGIN;
    return origin ? [{ source: '/api/v1/:path*', destination: origin.replace(/\/$/, '') + '/api/v1/:path*' }] : [];
  },
  // configure image optimization
  images: {
    formats: ['image/avif', 'image/webp'],
    remotePatterns: [
      {
        protocol: 'https',
        hostname: '**',
      },
    ],
    deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048, 3840],
    minimumCacheTTL: 60 * 60 * 24 * 7, // 7 days
  },
  // configure security headers
  headers: async () => [
    {
      source: '/serwist/:path*',
      headers: [{ key: 'Cache-Control', value: 'no-cache, no-store, must-revalidate' }],
    },
    {
      source: '/(.*)',
      headers: [
        {
          key: 'X-Content-Type-Options',
          value: 'nosniff',
        },
        {
          key: 'X-Frame-Options',
          value: 'DENY',
        },
        {
          key: 'X-XSS-Protection',
          value: '1; mode=block',
        },
      ],
    },
  ],
};

export default withSerwist(withNextIntl(withMDX(nextConfig)));
