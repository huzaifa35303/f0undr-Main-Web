/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  transpilePackages: ['lucide-react'],
  async redirects() {
    return [
      {
        source: '/:path*',
        has: [
          {
            type: 'host',
            value: 'f0undrteam.site',
          },
        ],
        destination: 'https://www.f0undrteam.site/:path*',
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
