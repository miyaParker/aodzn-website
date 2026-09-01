// Custom next/image loader (wired up via next.config.ts's images.loaderFile),
// applied to every <Image> in the app. Sanity Studio doesn't compress on
// upload — a source photo can be an uncompressed multi-megapixel original
// (one project's was a 40MB, 6123x4082 screenshot) — and asking next/image's
// own optimizer to download and decode that directly is what was crashing
// image requests with a 500. Sanity's CDN already accepts resize/format/
// quality params on any asset URL, so this hands the exact width Next asked
// for straight to Sanity instead, which is both correct (a real per-
// breakpoint resize) and safe (Next's server never touches the original).
//
// Unsplash (used for a handful of placeholder photos) accepts the same
// `w`/`q`/`auto`/`fit` resize params, so it gets the same treatment. Local
// /public paths and any other host are returned as-is — same behavior a
// plain <img> already had for them (Next's own optimizer is bypassed
// entirely once a custom loader is configured, so there's nothing left to
// fall back to for those; this app has no other remote image hosts).
const RESIZABLE_HOSTS = new Set(['cdn.sanity.io', 'images.unsplash.com', 'plus.unsplash.com'])

export default function sanityImageLoader({ src, width, quality }: { src: string; width: number; quality?: number }) {
  let url: URL
  try {
    url = new URL(src)
  } catch {
    return src
  }

  if (!RESIZABLE_HOSTS.has(url.hostname)) return src

  url.searchParams.set('w', String(width))
  url.searchParams.set('q', String(quality ?? 75))
  url.searchParams.set('auto', 'format')
  url.searchParams.set('fit', url.hostname === 'cdn.sanity.io' ? 'max' : 'crop')
  return url.toString()
}
