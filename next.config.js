/** @type {import('next').NextConfig} */
const nextConfig = {
  basePath: process.env.BASEPATH,
  compiler: {
    styledComponents: true
  },
  images: {
    domains: ['likecard-space.fra1.digitaloceanspaces.com'],
    remotePatterns: [
      {
        protocol: 'http',
        hostname: '38.242.135.27',
        port: '8090',
        pathname: '/**'
      },
      {
        protocol: 'http',
        hostname: 'localhost',
        port: '8090',
        pathname: '/**'
      },
      {
        protocol: 'http',
        hostname: 'localhost',
        port: '8093',
        pathname: '/**'
      },
      {
        protocol: 'http',
        hostname: '38.242.135.27',
        port: '8093',
        pathname: '/**'
      },
      {
        protocol: 'http',
        hostname: '38.242.135.27',
        port: '3032',
        pathname: '/**'
      }
    ]
  },
  // TODO: below line is added to resolve twice event dispatch in the calendar reducer
  reactStrictMode: false
}

module.exports = nextConfig
