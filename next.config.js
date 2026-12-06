const path = require('path')

/** @type {import('next').NextConfig} */
module.exports = {
  // Build a fully static site into ./out, served by Cloudflare Workers (see wrangler.jsonc).
  output: 'export',
  sassOptions: {
    includePaths: [path.join(__dirname, 'styles')],
  },
  images: {
    // Static export has no image-optimisation server.
    unoptimized: true,
  },
}
