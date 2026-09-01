import { createImageUrlBuilder, type SanityImageSource } from '@sanity/image-url'

import { dataset, projectId } from '../env'

// https://www.sanity.io/docs/image-url
const builder = createImageUrlBuilder({ projectId, dataset })

export const urlFor = (source: SanityImageSource) => {
  return builder.image(source)
}

// Sanity's CDN asset URLs encode the original file's pixel dimensions in
// their filename (.../images/{project}/{dataset}/{assetId}-{width}x{height}.{ext}),
// so a plain `asset->url` string already carries everything next/image needs
// for a non-fill <Image> — no extra "dimensions" field has to be queried for.
// Falls back to a generic wordmark-ish ratio for URLs that don't match (a
// local /public path, or a non-Sanity source).
export function sanityImageDimensions(url: string): { width: number; height: number } {
  const match = url.match(/-(\d+)x(\d+)\.\w+$/)
  return match ? { width: Number(match[1]), height: Number(match[2]) } : { width: 200, height: 50 }
}
