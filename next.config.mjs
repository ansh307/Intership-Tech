/** @type {import('next').NextConfig} */
const nextConfig = {
     async rewrites() {
        return [
          {
            source: '/api/:path*',
            destination: 'https://zenquotes.io/api/random'
          },
        ]
      },
};

export default nextConfig;
