/** @type {import('next').NextConfig} */
const nextConfig = {
  pageExtensions: ['js', 'jsx'],
  reactStrictMode: true,
  async redirects() {
    return [
      {
        source: '/',
        destination: '/docs/getting-started/introduction',
        permanent: false,
      },
    ];
  },
};

module.exports = nextConfig;
