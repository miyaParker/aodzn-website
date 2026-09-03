import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Project } from '../../types';

// Tints a project's brand hex for use as a section background — keeps every
// color block on the page tied to that project's own palette instead of a
// fixed set of case-study colors.
export function tint(hex: string, alpha: number) {
  const clean = hex.replace('#', '');
  const r = parseInt(clean.slice(0, 2), 16);
  const g = parseInt(clean.slice(2, 4), 16);
  const b = parseInt(clean.slice(4, 6), 16);
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}

// Darkens a project's brand hex toward black — used where a color needs to
// carry a large solid area (a banner, a label band) without reading as too
// bright/saturated at that size, while the palette's own listed hex stays
// untouched everywhere it's shown as-is (swatches, pillars, etc.).
export function shade(hex: string, amount: number) {
  const clean = hex.replace('#', '');
  const r = Math.round(parseInt(clean.slice(0, 2), 16) * (1 - amount));
  const g = Math.round(parseInt(clean.slice(2, 4), 16) * (1 - amount));
  const b = Math.round(parseInt(clean.slice(4, 6), 16) * (1 - amount));
  const toHex = (c: number) => c.toString(16).padStart(2, '0');
  return `#${toHex(r)}${toHex(g)}${toHex(b)}`;
}

// Picks black or white ink for text sitting directly on a project's brand
// color (relative luminance per WCAG) — avoids the page silently going
// unreadable the day a project's primaryColor/accentColor is a light tint
// instead of the dark/saturated ones every current project happens to use.
export function ink(hex: string, alpha = 1) {
  const clean = hex.replace('#', '');
  const r = parseInt(clean.slice(0, 2), 16);
  const g = parseInt(clean.slice(2, 4), 16);
  const b = parseInt(clean.slice(4, 6), 16);
  const toLinear = (c: number) => {
    const s = c / 255;
    return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
  };
  const luminance = 0.2126 * toLinear(r) + 0.7152 * toLinear(g) + 0.0722 * toLinear(b);
  const [ir, ig, ib] = luminance > 0.45 ? [17, 17, 17] : [255, 255, 255];
  return `rgba(${ir}, ${ig}, ${ib}, ${alpha})`;
}

export function Reveal({
  children,
  className,
  style,
}: {
  children: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
}) {
  return (
    <div className={className} style={style}>
      {children}
    </div>
  );
}

// Full-bleed dark banner shared by every case-study template: project
// wordmark and Sector/Year meta pinned top-left/top-right above a huge
// headline, tinted with the project's own accent/primary colors. `background`
// and `accent` let a template override the banner/text colors (e.g. a
// specific palette color) without touching the project's own primaryColor/
// accentColor used elsewhere on the page.
export function CaseStudyHero({
  project,
  background,
  accent,
}: {
  project: Project;
  background?: string;
  accent?: string;
}) {
  const { primaryColor, accentColor } = project;
  const bg = background ?? accentColor;
  const fg = accent ?? primaryColor;
  return (
    <section
      id="overview"
      className="relative pt-36 sm:pt-44 pb-16 sm:pb-20 px-5 xl:px-16 overflow-hidden"
      style={{ backgroundColor: bg }}
    >
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-8 sm:gap-4 mb-8 sm:mb-10">
        <span
          className="font-display font-medium uppercase tracking-wide text-4xl sm:text-5xl"
          style={{ color: fg }}
        >
          {project.title}
        </span>

        <div className="flex items-center gap-12 sm:gap-16">
          <div className="flex flex-col gap-1.5">
            <span className="text-sm sm:text-base font-bold uppercase tracking-widest" style={{ color: fg }}>
              Sector
            </span>
            <span className="text-lg sm:text-xl font-semibold" style={{ color: ink(bg) }}>{project.domain}</span>
          </div>
          <div className="flex flex-col gap-1.5">
            <span className="text-sm sm:text-base font-bold uppercase tracking-widest" style={{ color: fg }}>
              Year
            </span>
            <span className="text-lg sm:text-xl font-semibold" style={{ color: ink(bg) }}>{project.year}</span>
          </div>
        </div>
      </div>

      <h1
        className="font-medium text-base sm:text-lg lg:text-4xl leading-[1.3] tracking-tight max-w-2xl"
        style={{ fontFamily: 'var(--font-sans)', color: ink(bg) }}
      >
        {project.subtitle}
      </h1>
    </section>
  );
}

// Closing bridge to the Footer, shared by every case-study template: a
// full-bleed link to whichever project follows this one in the Works order,
// so a reader who just finished a case study has somewhere to go next
// instead of hitting the footer immediately.
export function NextProjectSection({ project }: { project: Project }) {
  return (
    <Link
      href={`/works/${project.id}`}
      data-cursor="view"
      data-cursor-text="VIEW CASE STUDY"
      className="group relative flex flex-col items-center justify-center gap-6 py-24 sm:py-36 px-5 xl:px-16 overflow-hidden bg-black text-white text-center"
    >
      <Image
        src={project.image}
        alt={`${project.title} preview`}
        fill
        loading="lazy"
        sizes="100vw"
        className="object-cover opacity-40 transition-transform duration-700 group-hover:scale-105"
      />
      <div className="absolute inset-0 bg-black/50 transition-colors group-hover:bg-black/40" />

      <span className="relative z-10 text-sm sm:text-base font-bold uppercase tracking-widest text-white/70">
        Next Up
      </span>
      <h2 className="relative z-10 font-display font-medium uppercase text-6xl sm:text-8xl lg:text-9xl leading-[0.92]">
        {project.title}
      </h2>
      <span className="relative z-10 text-sm sm:text-base font-bold uppercase tracking-widest underline underline-offset-4 decoration-white/40 group-hover:decoration-white transition-colors">
        View Case Study
      </span>
    </Link>
  );
}

// Auto-advancing carousel through a set of images, used where a single
// static frame would otherwise sit in a grid alongside real photos. Swaps
// the frame on an interval with a hard cut — no transition.
export function GallerySlideshow({
  images,
  alt,
  className,
}: {
  images: string[];
  alt: string;
  className?: string;
}) {
  const [index, setIndex] = React.useState(0);

  React.useEffect(() => {
    const timer = setInterval(() => {
      setIndex((i) => (i + 1) % images.length);
    }, 3000);
    return () => clearInterval(timer);
  }, [images.length]);

  return (
    <div className={`relative overflow-hidden bg-neutral-100 ${className ?? ''}`}>
      <Image
        src={images[index]}
        alt={alt}
        fill
        sizes="(max-width: 1024px) 100vw, 33vw"
        className="object-cover"
      />
    </div>
  );
}
