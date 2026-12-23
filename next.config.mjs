/** @type {import('next').NextConfig} */
const nextConfig = {
  // The memberships page was replaced by prepaid packages. Keep old links working.
  async redirects() {
    return [{ source: "/memberships", destination: "/packages", permanent: true }]
  },
  typescript: {
    ignoreBuildErrors: true,
  },
}

export default nextConfig
