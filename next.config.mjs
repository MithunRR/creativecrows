/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  async redirects() {
    return [
      // Legacy alias — kept from the original react-router setup.
      { source: '/projects', destination: '/portfolio', permanent: true },
    ]
  },
}

export default nextConfig
