'use client';

import React, { useEffect, useRef, useState } from 'react';
import { motion, useScroll, useTransform, useMotionValueEvent } from 'motion/react';
import Link from 'next/link';
import PortfolioCard, { PortfolioClientTag } from './PortfolioCard';
import { HomePageContent, Project } from '../types';

const EASE = [0.76, 0, 0.24, 1] as const;

// Card images come straight from Sanity's asset CDN as full-resolution
// originals (`image.asset->url`, no size applied) — one project's source
// upload was an uncompressed 6123x4082 screenshot (~40MB), which took long
// enough to download/decode that its frame just showed the gradient overlay
// with nothing behind it. Sanity's CDN accepts resize/format params on any
// asset URL, so request a display-sized, compressed variant instead of the
// original for every project rather than relying on each upload already
// being web-sized.
function sizedImageUrl(url: string, width: number) {
  try {
    const parsed = new URL(url);
    parsed.searchParams.set('w', String(width));
    parsed.searchParams.set('q', '75');
    parsed.searchParams.set('auto', 'format');
    parsed.searchParams.set('fit', 'max');
    return parsed.toString();
  } catch {
    return url;
  }
}

// One full viewport of scroll "dwell" per project — the image filmstrip on
// the right travels exactly one frame per project across that range while
// the sticky left panel's text swaps to match whichever frame is current.
const VH_PER_PROJECT = 100;
// The next project becomes active once the current one is mostly scrolled
// off screen, not only once it's fully gone — waiting for 100% reads as
// laggy since the incoming image is already most of the way into view.
const ACTIVATE_AT = 0.7;

interface PortfolioSectionProps {
  projects: Project[];
  content: HomePageContent['portfolioSection'];
}

export default function PortfolioSection({ projects, content }: PortfolioSectionProps) {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  // The CTA button is appended to the filmstrip as one extra (short) frame
  // rather than an overlay pinned on top of the current image — scrolling
  // past the last project reveals it exactly the way scrolling to one more
  // image would. It's sized to its own content, not a fixed vh block, so
  // its real rendered height (in vh, to stay unit-consistent with the rest
  // of this scroll math) is measured live and used as the extra scroll
  // dwell reserved in both the section height and the transform's range —
  // otherwise the filmstrip would run out of scroll distance before the
  // button comes into view.
  const ctaRef = useRef<HTMLButtonElement | null>(null);
  const [ctaVh, setCtaVh] = useState(0);

  useEffect(() => {
    const el = ctaRef.current;
    if (!el) return;

    const sync = () => setCtaVh((el.getBoundingClientRect().height / window.innerHeight) * 100);

    const ro = new ResizeObserver(sync);
    ro.observe(el);
    window.addEventListener('resize', sync);
    sync();

    return () => {
      ro.disconnect();
      window.removeEventListener('resize', sync);
    };
  }, []);

  // Same idea as the CTA measurement above, but for the intro paragraph
  // prepended before the first project frame: it's sized to its own content
  // rather than a fixed vh block, so its real height is measured and added
  // to the scroll dwell — otherwise the filmstrip's translateY math would be
  // off by however tall this block actually renders.
  const introRef = useRef<HTMLDivElement | null>(null);
  const [introVh, setIntroVh] = useState(0);

  useEffect(() => {
    const el = introRef.current;
    if (!el) return;

    const sync = () => setIntroVh((el.getBoundingClientRect().height / window.innerHeight) * 100);

    const ro = new ResizeObserver(sync);
    ro.observe(el);
    window.addEventListener('resize', sync);
    sync();

    return () => {
      ro.disconnect();
      window.removeEventListener('resize', sync);
    };
  }, []);

  const totalScrollVh = introVh + (projects.length - 1) * VH_PER_PROJECT + ctaVh;
  const sectionHeightVh = introVh + projects.length * VH_PER_PROJECT + ctaVh;

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end end'],
  });

  useMotionValueEvent(scrollYProgress, 'change', (v) => {
    const scrolledPastIntro = v * totalScrollVh - introVh;
    const idx = Math.floor((scrolledPastIntro - VH_PER_PROJECT * ACTIVATE_AT) / VH_PER_PROJECT) + 1;
    setActiveIndex(Math.min(projects.length - 1, Math.max(0, idx)));
  });

  const rawY = useTransform(scrollYProgress, [0, 1], [0, -totalScrollVh]);
  const filmstripY = useTransform(rawY, (v) => `${v}vh`);

  const activeProject = projects[activeIndex];

  return (
    <section id="works" className="relative w-full bg-white text-black border-t" style={{ borderColor: '#737373' }}>
      {/* Desktop: sticky-left / scroll-synced-right scrollytelling. The
          scroll-jack height lives on this wrapper (hidden entirely on
          mobile) rather than on the outer <section> — the mobile fallback
          below is a plain stacked block with its own natural height, and
          forcing the outer section to this same tall, desktop-only value
          left it either overflowing with dead space or, with too few
          projects, shorter than the mobile content actually needed —
          clipping/covering the final "View all works" button under
          whatever section came next. Same pattern as JourneySection's
          pinRef further down this page. */}
      <div ref={sectionRef} className="hidden lg:block relative" style={{ height: `${sectionHeightVh}vh` }}>
        <div className="sticky top-0 h-screen w-full overflow-hidden">
          <div className="grid grid-cols-12 h-full">
            <div className="col-span-4 h-full relative px-8 xl:pl-16 xl:pr-12 z-10 bg-white">
              <div className="absolute top-10 left-8 xl:left-16">

              </div>

              <div className="h-full flex flex-col justify-center gap-6 relative">
                <p className="text-sm text-neutral-500 font-bold uppercase tracking-wider overflow-hidden mb-4">
                  <motion.span
                    className="block"
                    initial={{ y: '100%', opacity: 0 }}
                    whileInView={{ y: '0%', opacity: 1 }}
                    viewport={{ once: true, amount: 0 }}
                    transition={{ duration: 0.7, ease: EASE }}
                  >
                    {content.eyebrowLabel}
                  </motion.span>
                </p>
                <PortfolioCard project={activeProject} />
              </div>

              <div className="absolute bottom-10 left-8 xl:left-16">
                <PortfolioClientTag project={activeProject} clientLabel={content.clientLabel} />
              </div>
            </div>

            <div className="col-span-8 h-full relative overflow-hidden">
              <motion.div style={{ y: filmstripY }} className="flex flex-col">
                <div ref={introRef} className="w-full py-16">
                  <p className="font-medium text-xl sm:text-2xl xl:text-3xl text-neutral-600 leading-[140%] tracking-tight max-w-3xl">
                    {content.introText}
                  </p>
                </div>
                {projects.map((project) => (
                  <ImageFrame
                    key={project.id}
                    project={project}
                    className="h-screen"
                    isActive={project.id === activeProject.id}
                    caseStudyCtaLabel={content.caseStudyCtaLabel}
                  />
                ))}
              </motion.div>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile / tablet: plain stacked fallback, no scroll-jacking */}
      <div className="lg:hidden">
        <div className="px-4 sm:px-6 py-16">
          <p className="text-sm text-neutral-500 uppercase tracking-widest overflow-hidden">
            <motion.span
              className="block"
              initial={{ y: '100%', opacity: 0 }}
              whileInView={{ y: '0%', opacity: 1 }}
              viewport={{ once: true, amount: 0 }}
              transition={{ duration: 0.7, ease: EASE }}
            >
              {content.eyebrowLabel}
            </motion.span>
          </p>
        </div>
        <div className="divide-y divide-black/10 border-t border-black/10">
          {projects.map((project) => (
            <div key={project.id} className="flex flex-col">
              <div className="px-4 sm:px-6 py-16 flex flex-col gap-8">
                <PortfolioCard project={project} />
                <PortfolioClientTag project={project} clientLabel={content.clientLabel} />
              </div>
              <ImageFrame
                project={project}
                className="h-[360px] sm:h-[460px]"
                isActive
                caseStudyCtaLabel={content.caseStudyCtaLabel}
              />
            </div>
          ))}
        </div>
        <div className="p-4 sm:p-6">
          <button
            onClick={() => document.querySelector('#work')?.scrollIntoView({ behavior: 'smooth' })}
            className="w-full py-5 rounded-sm bg-[#04a3cc] text-black text-sm font-bold uppercase tracking-widest hover:brightness-110 transition-all"
          >
            {content.viewAllLabel}
          </button>
        </div>
      </div>
    </section>
  );
}

function ImageFrame({
  project,
  className = '',
  isActive,
  caseStudyCtaLabel,
}: {
  project: Project;
  className?: string;
  isActive: boolean;
  caseStudyCtaLabel: string;
}) {
  const initials = project.client.charAt(0).toUpperCase();

  return (
    <Link
      href={`/works/${project.id}`}
      aria-label={`${caseStudyCtaLabel}: ${project.title}`}
      data-cursor="view"
      data-cursor-text={caseStudyCtaLabel}
      className={`relative w-full overflow-hidden cursor-pointer p-2 block focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white ${className}`}
    >
      <div className="relative w-full h-full rounded-sm overflow-hidden">
        {project.image && (
          <motion.img
            src={sizedImageUrl(project.image, 1600)}
            alt={`${project.title} project preview`}
            loading="lazy"
            className="absolute inset-0 w-full h-full object-cover"
            animate={{
              filter: isActive ? 'blur(0px) brightness(1)' : 'blur(24px) brightness(0.25)',
              scale: isActive ? 1 : 1.1,
            }}
            transition={{ duration: 0.3, ease: [0.25, 1, 0.5, 1] }}
          />
        )}
        <div className="absolute inset-0 bg-linear-to-t from-black/70 via-black/10 to-black/30 pointer-events-none" />

        <div className="absolute inset-0 flex items-center justify-center gap-3 sm:gap-4 px-6">
          {project.logo ? (
            <div className="w-9 h-9 sm:w-12 sm:h-12 shrink-0 rounded-sm overflow-hidden bg-white flex items-center justify-center p-1.5">
              <img src={project.logo} alt="" className="w-full h-full object-contain" />
            </div>
          ) : (
            <div
              className="w-9 h-9 sm:w-12 sm:h-12 shrink-0 rounded-sm flex items-center justify-center text-white font-bold text-base sm:text-lg"
              style={{ backgroundColor: project.primaryColor }}
            >
              {initials}
            </div>
          )}
          <span className="font-display font-medium uppercase text-white text-3xl sm:text-5xl lg:text-6xl drop-shadow-[0_2px_12px_rgba(0,0,0,0.5)]">
            {project.title}
          </span>
        </div>
      </div>
    </Link>
  );
}