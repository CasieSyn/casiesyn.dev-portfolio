/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'cdn.jsdelivr.net',
        pathname: '/gh/devicons/devicon/**',
      },
    ],
  },
  sassOptions: {
    includePaths: ['./styles'],
  },
  async redirects() {
    return [
      { source: '/work', destination: '/projects', permanent: true },
      { source: '/work/:slug', destination: '/projects/:slug', permanent: true },
      {
        source: '/:path*',
        has: [{ type: 'host', value: 'www.caseysinoy.dev' }],
        destination: 'https://caseysinoy.dev/:path*',
        permanent: true,
      },
    ]
  },
}

module.exports = nextConfig
