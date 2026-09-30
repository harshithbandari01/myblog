/** @type {import('next').NextConfig} */
const isProd = process.env.NODE_ENV === 'production';
const BASE_PATH = isProd ? '/myblog' : '';

const nextConfig = {
  output: 'export',
  trailingSlash: true,
  images: {
    unoptimized: true,
  },
  // Repo is "myblog" under username "harshithbandari01"
  // → GitHub Pages serves it at: harshithbandari01.github.io/myblog/
  basePath: BASE_PATH || undefined,
  assetPrefix: BASE_PATH || undefined,
  // Expose basePath to client components (e.g. for markdown image src prefixing)
  env: {
    NEXT_PUBLIC_BASE_PATH: BASE_PATH,
  },
};

module.exports = nextConfig;
