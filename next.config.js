/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // Fix for ChunkLoadError during development
  webpack: (config, { dev, isServer }) => {
    if (dev && !isServer) {
      // Improve chunk loading reliability
      config.optimization = {
        ...config.optimization,
        splitChunks: {
          chunks: 'all',
          cacheGroups: {
            default: false,
            vendors: false,
            // Create a separate chunk for pages
            pages: {
              name: 'pages',
              chunks: 'all',
              test: /[\\/]app[\\/]/,
              priority: 20,
            },
          },
        },
      };
    }
    return config;
  },
  // Improve development experience
  onDemandEntries: {
    // Period (in ms) where the server will keep pages in the buffer
    maxInactiveAge: 25 * 1000,
    // Number of pages that should be kept simultaneously without being disposed
    pagesBufferLength: 2,
  },
}

module.exports = nextConfig

