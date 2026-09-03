'use client';

import React, { useEffect, useState } from 'react';
import Image from 'next/image';
import Navbar from '../Navbar';
import Footer from '../Footer';
import ContactModal from '../ContactModal';
import { HomePageContent, Project, SiteSettings } from '../../types';
import { tint, shade, ink, Reveal, CaseStudyHero, NextProjectSection } from './caseStudyHelpers';

interface BrandCaseStudyViewProps {
  project: Project;
  nextProject?: Project;
  siteSettings: SiteSettings;
  footerCta: HomePageContent['footerCta'];
  contactModalContent: HomePageContent['contactModal'];
}

// Loads a Google Font by name so the page can actually be set in the
// project's own brand typeface rather than just describing it — silently
// no-ops (falls back to the site sans stack) for a name Google Fonts
// doesn't have.

// Bold-then-normal pair of independent CMS fields, used in the Story/Identity
// scrolling columns — mirrors the product template's overview/challenge
// treatment. Each half is its own field (not one blob split on blank lines),
// so a project can supply just the first, and the second renders nothing —
// no dangling gap — instead of silently depending on how the first was typed.
function ParaPair({ lead, detail }: { lead?: string; detail?: string }) {
  return (
    <div className="pb-6 lg:pb-8">
      {lead && (
        <Reveal className="px-5 xl:px-16">
          <p className="text-xl sm:text-2xl font-medium tracking-tight text-neutral-900 leading-relaxed">{lead}</p>
        </Reveal>
      )}
      {detail && (
        <Reveal className="px-5 xl:px-16 ">
          <p className="mt-4 lg:mt-8 text-lg font-normal text-neutral-700 leading-relaxed">{detail}</p>
        </Reveal>
      )}
    </div>
  );
}

function useGoogleFont(name?: string) {
  useEffect(() => {
    if (!name) return;
    const id = `google-font-${name.replace(/\s+/g, '-').toLowerCase()}`;
    if (document.getElementById(id)) return;
    const link = document.createElement('link');
    link.id = id;
    link.rel = 'stylesheet';
    link.href = `https://fonts.googleapis.com/css2?family=${encodeURIComponent(
      name.trim().replace(/\s+/g, '+')
    )}:wght@300;400;500;600;700;800&display=swap`;
    document.head.appendChild(link);
  }, [name]);
}

export default function BrandCaseStudyView({
  project,
  nextProject,
  siteSettings,
  footerCta,
  contactModalContent,
}: BrandCaseStudyViewProps) {
  const [contactOpen, setContactOpen] = useState(false);

  const { caseStudy: cs, primaryColor, accentColor, brandIdentity: brand } = project;

  // Walks the project's own application photography in rotation, same
  // cursor pattern as the product case-study template, so every section
  // that wants a real image just asks for the next one.
  let imgCursor = 0;
  const nextImg = () => cs.gallery[imgCursor++ % cs.gallery.length];
  const galleryAlt = `${project.title} brand application`;

  const palette = brand?.colorPalette ?? [];
  const swatch = (i: number, fallback: string) => palette[i % Math.max(palette.length, 1)]?.hex ?? fallback;

  // The hero banner and Story/Identity bands read straight from the CMS so
  // a client can set their own colors; unset falls back to a darkened
  // Primary Color rather than assuming any particular palette entry exists.
  const accentBandColor = brand?.accentBandColor || shade(primaryColor, 0.55);
  const accentBandTextColor = brand?.accentBandTextColor || primaryColor;

  useGoogleFont(brand?.typography?.typefaceName);
  const brandFont = brand?.typography?.typefaceName
    ? `'${brand.typography.typefaceName}', var(--font-sans)`
    : undefined;

  const navItems = [
    { label: 'Overview', href: '#overview' },
    { label: 'Story', href: '#story' },
    { label: 'Identity', href: '#identity' },
    { label: 'Impact', href: '#impact' },
  ];

  return (
    <div className="relative min-h-screen bg-white text-[#111111] antialiased selection:bg-black selection:text-white overflow-x-hidden">
      <Navbar
        siteSettings={siteSettings}
        navItems={navItems}
        onOpenContact={() => setContactOpen(true)}
        onOpenShowreel={() => {}}
      />

      <main className="relative z-10" style={{ fontFamily: brandFont }}>
        <CaseStudyHero project={project} background={accentBandColor} accent={accentBandTextColor} />

        {/* Brand Story: left column pins in place while a real image + the
            name's meaning scroll past it — same composition as the product
            template's Challenge section, carrying the brand's own story. */}
        {brand?.story && (
          <section id="story" className="lg:grid lg:grid-cols-2 mb-2">
            {/* Outer grid cell has no explicit height, so it stretches to
                match the right column's real content height (CSS Grid's
                default align-items:stretch); the sticky panel is the INNER
                element instead, so its own h-screen doesn't block that
                stretch — without this split, the panel would sit at its own
                short natural height and leave blank grid-row space below it
                whenever the right column runs longer than one viewport. */}
            <div>
              <div
                className="lg:sticky lg:top-0 lg:h-screen flex flex-col"
                style={{ backgroundColor: tint(accentBandColor, 0.12) }}
              >
                <div className="flex-1 flex items-center px-5 xl:px-16 py-16 lg:py-0">
                  <h2
                    className="uppercase text-6xl sm:text-7xl lg:text-9xl leading-[0.92] max-w-md"
                    style={{ fontWeight: 600 }}
                  >
                    {brand.storyHeadline || 'The Story Behind The Name'}
                  </h2>
                </div>
                <div className="px-5 xl:px-16 py-14" style={{ backgroundColor: accentBandColor }}>
                  <span className="text-2xl sm:text-4xl font-semibold" style={{ color: ink(accentBandColor) }}>
                    Brand Story
                  </span>
                </div>
              </div>
            </div>

            <div className="flex flex-col gap-10">
              <Reveal className="relative aspect-[2.7/2] overflow-hidden bg-neutral-100">
                <Image src={nextImg()} alt={galleryAlt} fill preload sizes="(max-width: 1024px) 100vw, 50vw" className="object-cover" />
              </Reveal>
              <ParaPair lead={brand.story} detail={brand.storyDetail} />
              <Reveal className="relative aspect-[4/3] overflow-hidden bg-neutral-100">
                <Image src={nextImg()} alt={galleryAlt} fill loading="lazy" sizes="(max-width: 1024px) 100vw, 50vw" className="object-cover" />
              </Reveal>
              <ParaPair lead={brand.storyClosing} detail={brand.storyClosingDetail} />
            </div>
          </section>
        )}

        {/* Mission — the brand's own words, full-bleed on its accent color. */}
        {brand?.missionStatement && (
          <section
            className="relative py-24 sm:py-32 px-5 xl:px-16 flex flex-col items-center text-center gap-8 mb-2"
            style={{ backgroundColor: brand.missionBandColor || primaryColor }}
          >
            <Reveal className="max-w-4xl">
              <p
                className="font-medium tracking-tight text-3xl sm:text-5xl leading-[1.15]"
                style={{ color: ink(brand.missionBandColor || primaryColor) }}
              >
                {brand.missionStatement}
              </p>
            </Reveal>
          </section>
        )}

        {/* Brand Pillars — one full-bleed color panel per pillar, straight
            off the project's own palette, word-first and almost no copy. */}
        {!!brand?.pillars?.length && (
          <section
            className={`mb-2 ${
              brand.pillars.length === 1
                ? 'grid sm:grid-cols-1 lg:grid-cols-1'
                : brand.pillars.length === 2
                ? 'grid sm:grid-cols-2 lg:grid-cols-2'
                : brand.pillars.length === 3
                ? 'grid sm:grid-cols-3 lg:grid-cols-3'
                : 'grid sm:grid-cols-2 lg:grid-cols-4'
            }`}
          >
            {brand.pillars.map((p, i) => {
              const bg = p.color || swatch(i, primaryColor);
              return (
                <Reveal
                  key={p.label}
                  className="flex flex-col justify-end gap-3 px-8 py-16 sm:py-20 min-h-[220px] sm:min-h-[280px] border border-black/10"
                  style={{ backgroundColor: bg }}
                >
                  <span className="uppercase text-3xl sm:text-4xl font-bold tracking-tight" style={{ color: ink(bg) }}>
                    {p.label}
                  </span>
                  <p className="text-sm leading-relaxed max-w-[22ch]" style={{ color: ink(bg, 0.85) }}>
                    {p.description}
                  </p>
                </Reveal>
              );
            })}
          </section>
        )}

        {/* Logo & Identity: sticky-left / scrolling-right, mirroring the
            product template's Solution section — the mark, the thinking
            behind it, and the brand in the wild. */}
        {(brand?.logoConcept || project.logo) && (
          <section id="identity" className="lg:grid lg:grid-cols-2 mb-2">
            <div>
              <div
                className="lg:sticky lg:top-0 lg:h-screen flex flex-col"
                style={{ backgroundColor: tint(accentBandColor, 0.12) }}
              >
                <div className="flex-1 flex items-center px-5 xl:px-16 py-16 lg:py-0">
                  <h2 className="uppercase text-6xl sm:text-7xl lg:text-9xl leading-[0.92] max-w-md" style={{ fontWeight: 600 }}>
                    {brand?.identityHeadline || 'The Mark Behind The Brand'}
                  </h2>
                </div>
                <div className="px-5 xl:px-16 py-14" style={{ backgroundColor: accentBandColor }}>
                  <span className="text-2xl sm:text-4xl font-bold" style={{ color: ink(accentBandColor) }}>
                    Identity
                  </span>
                </div>
              </div>
            </div>

            <div className="flex flex-col gap-10">
              <Reveal className="flex items-center justify-center bg-white p-16">
                {project.logo ? (
                  <div className="relative w-full h-full">
                    <Image
                      src={project.logo}
                      alt={`${project.title} logo`}
                      // fill
                      loading="lazy"
                      width={1000}
                      height={1000}
                      // sizes="(max-width: 1024px) 100vw, 50vw"
                      className="object-contain w-full h-auto"
                    />
                  </div>
                ) : (
                  <span className="uppercase text-4xl font-semibold" style={{ color: accentBandTextColor, fontFamily: brandFont }}>
                    {project.title}
                  </span>
                )}
              </Reveal>

              <ParaPair lead={brand?.logoConcept} detail={brand?.logoConceptDetail} />

              {brand?.logoConstruction && (
                <Reveal className="flex flex-col">
                  <div className="relative aspect-[4/3] overflow-hidden bg-neutral-100">
                    <Image
                      src={brand.logoConstruction}
                      alt={`${project.title} logo construction`}
                      fill
                      loading="lazy"
                      sizes="(max-width: 1024px) 100vw, 50vw"
                      className="object-contain"
                    />
                  </div>
                  <span
                    className="px-5 xl:px-16 pt-10 pb-2 text-2xl sm:text-3xl font-extrabold uppercase tracking-tight"
                    style={{ color: accentBandColor }}
                  >
                    Logo Construction
                  </span>
                </Reveal>
              )}

              {!!brand?.logoMeaning?.length && (
                <Reveal
                  className={`mx-5 xl:mx-16 grid grid-cols-2 sm:grid-cols-3 border-t border-l border-black/10 ${
                    brand?.logoConstruction ? '-mt-8' : ''
                  }`}
                >
                  {brand.logoMeaning.map((m) => (
                    <div key={m.keyword} className="flex flex-col gap-1 p-4 border-r border-b border-black/10">
                      <span className="uppercase text-xl sm:text-2xl font-bold tracking-tight" style={{ color: accentBandColor }}>
                        {m.keyword}
                      </span>
                      {m.description && (
                        <span className="text-sm text-neutral-500 leading-snug">{m.description}</span>
                      )}
                    </div>
                  ))}
                </Reveal>
              )}

              <Reveal className="relative aspect-[4/3] overflow-hidden bg-neutral-100">
                <Image src={nextImg()} alt={galleryAlt} fill loading="lazy" sizes="(max-width: 1024px) 100vw, 50vw" className="object-cover" />
              </Reveal>
            </div>
          </section>
        )}

        {/* Core Principles — same full-bleed color-panel treatment as the
            pillars, one row down, so the palette carries the whole page. */}
        {!!brand?.principles?.length && (
          <section className="grid sm:grid-cols-3">
            {brand.principles.map((p, i) => {
              // Offsets by row (not just index) so a card never lands on the
              // same palette color as the card directly above it — plain
              // `i`-based cycling repeats every `cols` items, which is
              // exactly the grid's own row length, so every column would
              // otherwise repeat its row-1 color on every row after it.
              const row = Math.floor(i / 3);
              const bg = swatch(i + 2 + row, accentColor);
              return (
                <Reveal
                  key={p.title}
                  className="flex flex-col justify-end gap-3 px-8 py-16 sm:py-20 min-h-[220px] sm:min-h-[260px] border border-black/10"
                  style={{ backgroundColor: bg }}
                >
                  <span className="uppercase text-3xl sm:text-4xl font-bold tracking-tight" style={{ color: ink(bg) }}>
                    {p.title}
                  </span>
                  <p className="text-sm leading-relaxed max-w-[26ch]" style={{ color: ink(bg, 0.85) }}>
                    {p.description}
                  </p>
                </Reveal>
              );
            })}
          </section>
        )}

        {/* Brand in Application — full-bleed real photography, mixed
            large/paired frames instead of a text-first grid. */}
        {cs.gallery.length >= 4 && (
          <section className="p-4 flex flex-col gap-4">
            <Reveal className="relative aspect-[21/9] overflow-hidden bg-neutral-100">
              <Image src={nextImg()} alt={galleryAlt} fill loading="lazy" sizes="100vw" className="object-cover" />
            </Reveal>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Reveal className="relative aspect-square overflow-hidden bg-neutral-100">
                <Image src={nextImg()} alt={galleryAlt} fill loading="lazy" sizes="(max-width: 640px) 100vw, 50vw" className="object-cover" />
              </Reveal>
              <Reveal className="relative aspect-square overflow-hidden bg-neutral-100">
                <Image src={nextImg()} alt={galleryAlt} fill loading="lazy" sizes="(max-width: 640px) 100vw, 50vw" className="object-cover" />
              </Reveal>
            </div>
            <Reveal className="relative aspect-[21/9] overflow-hidden bg-neutral-100">
              <Image src={nextImg()} alt={galleryAlt} fill loading="lazy" sizes="100vw" className="object-cover" />
            </Reveal>
          </section>
        )}

        {/* Colour Palette — the palette itself as a full-bleed strip. */}
        {!!palette.length && (
          <section className="flex flex-col sm:flex-row">
            {palette.map((c) => (
              <Reveal
                key={c.name}
                className="flex-1 min-w-0 flex flex-col justify-end gap-1 px-6 py-14 sm:py-20 min-h-[160px] border border-black/10"
                style={{ backgroundColor: c.hex }}
              >
                <span className="text-xl sm:text-2xl font-semibold truncate" style={{ color: ink(c.hex) }}>{c.name}</span>
                <span className="text-sm sm:text-base font-mono truncate" style={{ color: ink(c.hex, 0.7) }}>{c.hex}</span>
              </Reveal>
            ))}
          </section>
        )}

        {/* Typography — the brand's own typeface, shown at the scale the
            rest of the page has been using it. */}
        {brand?.typography && (
          <section className="px-5 xl:px-16 py-24 sm:py-32 mb-2">
            <div className="flex flex-col items-center text-center gap-6">
              <span
                className="leading-none font-semibold"
                style={{ fontFamily: brandFont, fontSize: 'clamp(96px, 22vw, 280px)' }}
              >
                Aa
              </span>
              {brand.typography.typefaceName && (
                <span className="uppercase text-2xl sm:text-3xl font-semibold tracking-tight">
                  {brand.typography.typefaceName}
                </span>
              )}
              {brand.typography.description && (
                <p className="max-w-2xl text-lg text-neutral-700 leading-relaxed">{brand.typography.description}</p>
              )}
              {!!brand.typography.attributes?.length && (
                <p className="text-sm uppercase tracking-widest text-neutral-500">
                  {brand.typography.attributes.join('  ·  ')}
                </p>
              )}
            </div>
          </section>
        )}

        {/* Tone of Voice — same word-first color treatment as Pillars and
            Principles, closing out the identity system. */}
        {!!brand?.toneOfVoice?.length && (
          <section className="grid sm:grid-cols-2 lg:grid-cols-4 mb-2">
            {brand.toneOfVoice.map((t, i) => {
              const bg = swatch(i + 4, primaryColor);
              return (
                <Reveal
                  key={t.trait}
                  className="flex flex-col justify-end gap-3 px-8 py-16 sm:py-20 min-h-[200px] border border-black/10"
                  style={{ backgroundColor: bg }}
                >
                  <span className="uppercase text-2xl sm:text-3xl font-bold tracking-tight" style={{ color: ink(bg) }}>
                    {t.trait}
                  </span>
                  <p className="text-sm leading-relaxed max-w-[24ch]" style={{ color: ink(bg, 0.85) }}>
                    {t.description}
                  </p>
                </Reveal>
              );
            })}
          </section>
        )}

        {/* Impact: closes the page out with the growth narrative and
            metrics, same composition as the product case-study template. */}
        <section id="impact" className="py-24 sm:py-32 px-5 xl:px-16" style={{ backgroundColor: accentColor }}>
          <div className="max-w-3xl mx-auto text-center">
            <Reveal>
              <span className="text-sm sm:text-base font-bold uppercase tracking-widest" style={{ color: ink(accentColor, 0.6) }}>
                The Impact
              </span>
            </Reveal>
            <Reveal>
              <h2
                className="uppercase text-5xl sm:text-6xl lg:text-7xl leading-[0.95] mt-4"
                style={{ color: ink(accentColor), fontWeight: 600 }}
              >
                {cs.growthHeadline}
              </h2>
            </Reveal>
            <Reveal>
              <p
                className="mt-8 text-xl sm:text-2xl leading-relaxed font-medium tracking-tight"
                style={{ color: ink(accentColor, 0.8) }}
              >
                {cs.growth}
              </p>
            </Reveal>
          </div>

          {!!project.metrics?.length && (
            <div className="mt-16 grid grid-cols-2 sm:grid-cols-3 gap-8 max-w-3xl mx-auto text-center">
              {project.metrics.map((m) => (
                <Reveal key={m.label} className="flex flex-col gap-2">
                  <span className="text-3xl sm:text-4xl font-semibold" style={{ color: ink(accentColor) }}>
                    {m.value}
                  </span>
                  <span
                    className="text-xs sm:text-sm uppercase tracking-widest"
                    style={{ color: ink(accentColor, 0.6) }}
                  >
                    {m.label}
                  </span>
                </Reveal>
              ))}
            </div>
          )}
        </section>

        {nextProject && <NextProjectSection project={nextProject} />}
      </main>

      <Footer siteSettings={siteSettings} footerCta={footerCta} onOpenContact={() => setContactOpen(true)} />

      <ContactModal
        isOpen={contactOpen}
        onClose={() => setContactOpen(false)}
        content={contactModalContent}
        projectContactEmail={siteSettings.projectContactEmail}
      />
    </div>
  );
}
