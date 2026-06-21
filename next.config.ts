import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  images: {
    remotePatterns: [{
      protocol: 'https',
      hostname: 'images.unsplash.com',
      port: '',
    },
    {
      protocol: 'https',
      hostname: 'enduring-flamingo-64.eu-west-1.convex.cloud',
      port: '',
    },
    {
      protocol: 'https',
      hostname: 'outgoing-owl-738.convex.cloud',
      port: '',
      pathname: '/**',
    },
    ]
  }
};

export default nextConfig;
