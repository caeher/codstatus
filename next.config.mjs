// Path the site is served under: "/codstatus" on caeher.github.io, empty on a
// custom domain. The deploy workflow sets it from the repository's Pages settings.
const basePath = (process.env.NEXT_PUBLIC_BASE_PATH ?? '').replace(/\/+$/, '')

/** @type {import('next').NextConfig} */
const nextConfig = {
  output: "export",
  basePath,
  images: {
    unoptimized: true,
  },
}

export default nextConfig
