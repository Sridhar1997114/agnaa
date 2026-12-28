/** @type {import('next').NextConfig} */
const nextConfig = {
  distDir: process.env.PORT === '3001' ? '.next_3001' : '.next',
  compress: true,
  images: {
    formats: ['image/avif', 'image/webp'],
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
      },
    ],
  },
  async headers() {
    if (process.env.NODE_ENV !== 'production') {
      return [];
    }
    return [
      {
        source: '/(.*)',
        headers: [
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'X-Frame-Options', value: 'DENY' },
          { key: 'X-XSS-Protection', value: '1; mode=block' },
        ],
      },
      {
        source: '/_next/static/(.*)',
        headers: [
          { key: 'Cache-Control', value: 'public, max-age=31536000, immutable' },
        ],
      },
      {
        source: '/(.*)\\.(png|jpg|jpeg|gif|svg|webp|ico)',
        headers: [
          { key: 'Cache-Control', value: 'public, max-age=31536000, immutable' },
        ],
      },
      {
        source: '/downloads/AVA-Web-Setup.exe',
        headers: [
          { key: 'Content-Disposition', value: 'attachment; filename="AVA-Web-Setup.exe"' },
          { key: 'Content-Type', value: 'application/octet-stream' },
        ],
      },
    ];
  },
  async redirects() {
    return [
      {
        source: '/:path*',
        has: [
          {
            type: 'host',
            value: 'www.agnaa.in',
          },
        ],
        destination: 'https://agnaa.in/:path*',
        permanent: true,
      },
      {
        source: '/geo',
        destination: '/codex',
        permanent: true,
      },
      {
        source: '/portfolio',
        destination: '/design-studio',
        permanent: true,
      },
      {
        source: '/ava',
        destination: '/voice',
        permanent: false,
      },
      {
        source: '/downloads/AVA-Setup.exe',
        destination: 'https://github.com/Sridhar1997114/ava/releases/download/ava-v2.0/AVA-Setup.exe',
        permanent: false,
      },
      {
        source: '/downloads/AVA-v2.0-macOS-Lite.dmg',
        destination: 'https://github.com/Sridhar1997114/ava/releases/download/ava-v2.0/AVA-v2.0-macOS-Lite.dmg',
        permanent: false,
      },
      {
        source: '/downloads/AVA-v2.0-macOS-Offline.dmg',
        destination: 'https://github.com/Sridhar1997114/ava/releases/download/ava-v2.0/AVA-v2.0-macOS-Offline.dmg',
        permanent: false,
      },
      {
        source: '/downloads/AVA-v2.0-macOS-Intel-Lite.dmg',
        destination: 'https://github.com/Sridhar1997114/ava/releases/download/ava-v2.0/AVA-v2.0-macOS-Intel-Lite.dmg',
        permanent: false,
      },
      {
        source: '/downloads/AVA-v2.0-macOS-Intel-Offline.dmg',
        destination: 'https://github.com/Sridhar1997114/ava/releases/download/ava-v2.0/AVA-v2.0-macOS-Intel-Offline.dmg',
        permanent: false,
      },
    ];
  },
};

export default nextConfig;
