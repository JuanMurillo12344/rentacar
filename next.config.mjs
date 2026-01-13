/** @type {import('next').NextConfig} */
const nextConfig = {
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    unoptimized: true,
  },
  serverExternalPackages: ['postgres', 'bcryptjs'],
  // Configuración de Turbopack (Next.js 16+)
  turbopack: {},
}

export default nextConfig
