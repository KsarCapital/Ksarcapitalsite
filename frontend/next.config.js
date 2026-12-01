/** @type {import('next').NextConfig} */
const apiUrl = process.env.API_URL || 'http://localhost:5080'

const nextConfig = {
  reactStrictMode: true,
  output: 'standalone',
  async redirects() {
    return [
      {
        source: '/contact--us',
        destination: '/contact',
        permanent: true
      }
    ]
  },
  async rewrites() {
    return [
      {
        source: '/api/:path*',
        destination: `${apiUrl}/:path*`
      }
    ]
  }
}

module.exports = nextConfig
