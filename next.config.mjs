import { withContentlayer } from 'next-contentlayer2'

/** @type {import('next').NextConfig} */
const nextConfig = {
  allowedDevOrigins: ['100.81.58.63', 'fedora.tail6b265a.ts.net'],
  // The repository already maintains AGENTS.MD; avoid a second case variant.
  agentRules: false,
  experimental: { agentUpgrade: false },
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "taxco-bucket.s3.us-east-2.amazonaws.com",
      },
    ],
  },
};

export default withContentlayer(nextConfig);
