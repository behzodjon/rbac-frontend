import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Allow images from external domains if needed
  images: {
    remotePatterns: [
      {
        protocol: 'http',
        hostname: 'localhost',
      },
      {
        protocol: 'http',
        hostname: 'admin-app.test',
      },
    ],
  },

  // Proxy API requests to avoid CORS issues in development
  async rewrites() {
    const apiUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000/api';
    // Extract base URL without /api
    const backendUrl = apiUrl.replace('/api', '');

    return [
      {
        source: '/api/proxy/:path*',
        destination: `${backendUrl}/api/:path*`,
      },
    ];
  },
};

export default nextConfig;
