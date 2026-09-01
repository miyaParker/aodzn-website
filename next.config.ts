import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  images: {
    // Every <Image> is resized by this custom loader — it asks Sanity's (or
    // Unsplash's) own CDN for each width Next needs, rather than Next's
    // built-in optimizer downloading the original itself. See the loader
    // for why: an uncompressed Sanity source upload was crashing that
    // optimizer outright. A custom loader returns the final URL directly,
    // so Next's own optimizer (and its remotePatterns allow-list) is
    // bypassed entirely — there's nothing left to configure there.
    loader: 'custom',
    loaderFile: './src/sanity/lib/imageLoader.ts',
  },
};

export default nextConfig;
