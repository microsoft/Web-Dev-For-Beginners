/** @type {import('next').NextConfig} */
const nextConfig = {
  turbopack: { root: import.meta.dirname },
  agentRules: false,
  experimental: { agentUpgrade: false, agentFeedback: false },
};

export default nextConfig;
