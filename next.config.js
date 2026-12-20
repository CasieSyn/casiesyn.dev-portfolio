/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'cdn.jsdelivr.net',
        pathname: '/gh/devicons/devicon/**',
      },
      {
        protocol: 'https',
        hostname: 'cdn.jsdelivr.net',
        pathname: '/npm/simple-icons@*/icons/**',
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
      // An old Create React App template used to be served here as a blank page
      { source: '/index.html', destination: '/', permanent: true },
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
