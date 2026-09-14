'use client';

import React, { useEffect, useRef } from 'react';
import Image from 'next/image';
import { motion } from 'motion/react';
import { usePathname } from 'next/navigation';
import { Instagram, Linkedin, Globe } from 'lucide-react';
import { gsap } from 'gsap';
import { sanityImageDimensions } from '../sanity/lib/image';
import { HomePageContent, SiteSettings, SocialLink } from '../types';
import CtaButton from './CtaButton';

interface FooterProps {
  siteSettings: SiteSettings;
  footerCta: HomePageContent['footerCta'];
  onOpenContact?: () => void;
}

// Lucide has no X/Twitter brand mark, so it's drawn by hand here to match
// the other icons' stroke-based sizing (className is the only prop used).
function XIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  );
}

const SOCIAL_ICONS: Record<SocialLink['label'], React.ComponentType<{ className?: string }>> = {
  Instagram: Instagram,
  LinkedIn: Linkedin,
  X: XIcon,
  Website: Globe,
};

// Small uppercase heading shared by the footer's Menu/Community/Contact
// columns — same weight/tracking as SectionEyebrow elsewhere on the site,
// just dimmer since it sits on a dark bg instead of announcing a whole page
// section.
function FooterColumnLabel({ text }: { text?: string }) {
  if (!text) return null;
  return <span className="text-xs font-bold uppercase tracking-widest text-white/40">{text}</span>;
}

export default function Footer({ siteSettings, footerCta, onOpenContact }: FooterProps) {
  const isHome = usePathname() === '/';
  const rootRef = useRef<HTMLDivElement>(null);
  const logoRef = useRef<HTMLDivElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const lineRef = useRef<HTMLSpanElement>(null);
  const highlightRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (logoRef.current) {
        gsap.fromTo(
          logoRef.current,
          { y: 24, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 1,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: logoRef.current,
              start: 'top 90%',
            },
          }
        );
      }

      if (lineRef.current && highlightRef.current) {
        const scrollTrigger = {
          trigger: headingRef.current,
          start: 'top 80%',
        };

        gsap.fromTo(
          lineRef.current,
          { opacity: 0, y: 60 },
          { opacity: 1, y: 0, duration: 1.2, ease: 'power3.out', scrollTrigger }
        );

        gsap.fromTo(
          highlightRef.current,
          { opacity: 0, y: 60 },
          { opacity: 1, y: 0, duration: 1.2, delay: 0.35, ease: 'power3.out', scrollTrigger }
        );
      }
    }, rootRef);

    return () => ctx.revert();
  }, []);

  const scrollToSection = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    if (!href.startsWith('#') || !isHome) return;
    e.preventDefault();
    const target = document.querySelector(href);
    if (target) target.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div ref={rootRef}>
      {/* CTA — its own section, separate from the footer proper. Off-white
          (not pure white) bg, condensed bold headline on the left, a short
          subtext + compact CTA pinned to the right at the same baseline as
          the headline's last line. */}
      <section className="bg-[#eef2f1] text-black px-5 xl:px-16 py-24 sm:py-28 flex flex-col gap-3 sm:gap-4">
        <p className="text-sm sm:text-base text-neutral-600 font-medium overflow-hidden">
          <motion.span
            className="block"
            initial={{ y: '100%', opacity: 0 }}
            whileInView={{ y: '0%', opacity: 1 }}
            viewport={{ once: true, amount: 0 }}
            transition={{ duration: 0.7, ease: [0.76, 0, 0.24, 1] }}
          >
            Have an idea worth shaping?
          </motion.span>
        </p>

        <div className="flex flex-col md:flex-row md:items-end justify-between gap-10 sm:gap-0">
          <h2
            ref={headingRef}
            className="text-7xl sm:text-8xl lg:text-[7rem] xl:text-[10rem] font-display font-medium uppercase leading-[0.85] text-black"
          >
            <span ref={lineRef} className="block">{footerCta.heading}</span>
            <span ref={highlightRef} className="block">{footerCta.headingHighlight}</span>
          </h2>

          <div className="flex flex-col gap-6 max-w-xs shrink-0 md:pb-2">
            {footerCta.subtext && (
              <p className="text-sm sm:text-base text-neutral-600 font-medium leading-relaxed">{footerCta.subtext}</p>
            )}
            <CtaButton
              label={footerCta.ctaLabel}
              onClick={onOpenContact}
              size="lg"
              variant="dark"
              className="w-fit"
            />
          </div>
        </div>
      </section>

      {/* Footer proper — logo + nav row, wordmark, and legal/social bar.
          Dark theme (plain black — no gradient glow) so the logo mark and
          nav read the same monochrome way the rest of the footer does. */}
      <footer className="bg-black text-white px-5 xl:px-16 pt-16 sm:pt-20 pb-6 flex flex-col gap-16 sm:gap-24">
        {/* lg:flex-row (not sm:) — the mission paragraph is shrink-0/max-w-md
            and the link grid also goes 2-column at sm, so pairing them side
            by side any earlier than lg leaves the tablet range squeezed
            between a ~448px paragraph and a two-column link grid with
            almost no room left. */}
        <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-10 lg:gap-16">
          {/* Short mission statement in place of a small logo mark — the
              giant wordmark further down already carries the brand, so
              this slot is free to say what AODZN is actually for. Sentence
              case (not title case, not uppercase) — only "Designing" is
              capitalized. */}
          <p className="max-w-md font-display font-medium text-5xl sm:text-6xl lg:text-7xl leading-[1.05] text-white shrink-0">
            Designing products <span className="text-neutral-500">intentionally</span>.
          </p>

          {/* Menu / Community — two grouped columns, each with its own
              heading rather than one flat link list. Contact column hidden
              for now; Social lives down in the legal bar instead. */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-10 sm:gap-x-16 lg:gap-x-24 gap-y-10">
            <div className="flex flex-col gap-3">
              <FooterColumnLabel text={siteSettings.footerMenuColumnLabel} />
              {siteSettings.footerMenuLinks.map((item) => {
                const isAnchor = item.href.startsWith('#');
                return (
                  <a
                    key={item.label}
                    href={isAnchor ? (isHome ? item.href : `/${item.href}`) : item.href}
                    onClick={(e) => scrollToSection(e, item.href)}
                    className="text-base sm:text-lg font-medium text-white/60 hover:text-white transition-colors"
                  >
                    {item.label}
                  </a>
                );
              })}
            </div>

            {/* Not CMS-managed like the columns around it — links to the
                About page's own Speaking/Mentorship/Bootcamp stack. Speaking
                has its own dedicated listing page; Mentorship and Bootcamp
                only exist as cards inside the pinned community-stack
                (id="community-stack"), so both land there for now. */}
            <div className="flex flex-col gap-3">
              <FooterColumnLabel text="Community" />
              <a
                href="/about/events"
                className="text-base sm:text-lg font-medium text-white/60 hover:text-white transition-colors"
              >
                Speaking Events
              </a>
              <a
                href="/about#community-stack"
                className="text-base sm:text-lg font-medium text-white/60 hover:text-white transition-colors"
              >
                Mentorship
              </a>
              <a
                href="/about#community-stack"
                className="text-base sm:text-lg font-medium text-white/60 hover:text-white transition-colors"
              >
                Bootcamp
              </a>
            </div>
          </div>
        </div>

        {/* Full-bleed wordmark */}
        <motion.div
          ref={logoRef}
          initial={{ y: 20, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
          className="w-full"
        >
          <a href={isHome ? '#home' : '/'} onClick={(e) => scrollToSection(e, '#home')} className="block">
            {siteSettings.logo && (
              <Image
                src={siteSettings.logo}
                alt={siteSettings.logoAlt}
                {...sanityImageDimensions(siteSettings.logo)}
                sizes="100vw"
                className="w-full h-auto max-h-40 sm:max-h-52 lg:max-h-64 xl:max-h-74"
                style={{ filter: 'brightness(0) invert(1)' }}
              />
            )}
          </a>
        </motion.div>

        <div className="w-full">
          <div className="pt-6 border-t border-white/15 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-sm font-medium text-white/50">
            <p>&copy;{new Date().getFullYear()} {siteSettings.copyrightName}</p>

            <div className="flex items-center gap-6">
              <a href="mailto:hello@aodzn.com" className="hover:text-white transition-colors">
                hello@aodzn.com
              </a>

              {siteSettings.footerLegalLinks.map((link) => (
                <a key={link.label} href={link.href} className="hover:text-white transition-colors">
                  {link.label}
                </a>
              ))}

              <div className="flex items-center gap-2">
                {siteSettings.socialLinks.map((link) => {
                  const Icon = SOCIAL_ICONS[link.label];
                  return (
                    <a
                      key={link.label}
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={link.label}
                      className="flex items-center justify-center w-8 h-8 rounded-sm border border-white/20 text-white/50 hover:text-white hover:border-white transition-colors"
                    >
                      <Icon className="w-3.5 h-3.5" />
                    </a>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}