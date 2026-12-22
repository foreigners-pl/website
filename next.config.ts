import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  reactCompiler: true,
  async redirects() {
    return [
      { source: '/immigration', destination: '/services/immigration', statusCode: 301 },
      { source: '/services/trc', destination: '/services/immigration/trc', statusCode: 301 },
      { source: '/documents/documents-list.pdf', destination: '/documents', statusCode: 301 },
      { source: '/documents/business-registration.pdf', destination: 'https://biznes.gov.pl/pl/portal/03155', statusCode: 301 },
    ];
  },
  async rewrites() {
    return [
      // Agreement signing API — proxied to the Nexus app so calls stay same-origin
      {
        source: '/api/sign/:path*',
        destination: 'https://nexus.foreigners.pl/api/sign/:path*',
      },
    ];
  },
};

export default nextConfig;

