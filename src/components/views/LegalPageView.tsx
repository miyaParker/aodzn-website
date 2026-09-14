'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import Navbar from '../Navbar';
import Footer from '../Footer';
import ContactModal from '../ContactModal';
import { HomePageContent, SiteSettings } from '../../types';

export interface LegalSection {
  heading: string;
  paragraphs: string[];
}

interface LegalPageViewProps {
  siteSettings: SiteSettings;
  footerCta: HomePageContent['footerCta'];
  contactModalContent: HomePageContent['contactModal'];
  title: string;
  effectiveDate: string;
  intro: string;
  sections: LegalSection[];
  contactIntro: string;
  contactEmail: string;
}

const CONTACT_HEADING = 'Contact Us';

const slugify = (text: string) => text.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');

// Shared shell for Privacy Policy / Terms of Use — plain long-form prose
// rather than the marketing views elsewhere on the site, since these pages
// exist to be read carefully rather than to sell anything. A static
// section nav sits to the left of the prose on wider screens so a reader
// can jump straight to the clause they care about.
export default function LegalPageView({
  siteSettings,
  footerCta,
  contactModalContent,
  title,
  effectiveDate,
  intro,
  sections,
  contactIntro,
  contactEmail,
}: LegalPageViewProps) {
  const [contactOpen, setContactOpen] = useState(false);

  const tocItems = [...sections.map((s) => s.heading), CONTACT_HEADING];
  const tocIds = tocItems.map(slugify);
  const [activeId, setActiveId] = useState(tocIds[0]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveId(entry.target.id);
        });
      },
      { rootMargin: '-140px 0px -70% 0px', threshold: 0 }
    );

    tocIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className="relative min-h-screen bg-[#FFFFFF] text-[#111111] antialiased selection:bg-black selection:text-white">
      <Navbar
        siteSettings={siteSettings}
        onOpenContact={() => setContactOpen(true)}
        onOpenShowreel={() => {}}
      />

      <main className="relative z-10 pt-28 px-5 xl:px-16">
        <nav aria-label="Breadcrumb" className="text-xs uppercase tracking-widest text-neutral-500 mb-6">
          <Link href="/" className="hover:text-black transition-colors">Home</Link>
          <span className="mx-2">/</span>
          <span className="text-black">{title}</span>
        </nav>

        <h1 className="font-display font-medium text-5xl sm:text-7xl lg:text-8xl leading-[0.95] text-black max-w-4xl">
          {title}
        </h1>

        <p className="mt-6 pb-8 border-b border-black/10 text-sm font-bold uppercase tracking-widest text-neutral-500">
          Effective {effectiveDate}
        </p>

        <div className="py-16 sm:py-24 grid grid-cols-1 lg:grid-cols-[220px_1fr] gap-x-24 gap-y-12">
          {/* Static section nav — left column, sticky on desktop. The
              active link tracks scroll position via IntersectionObserver
              so the reader can see which section they're currently in. */}
          <nav aria-label="Page sections" className="hidden lg:block">
            <div className="sticky top-32 flex flex-col gap-3">
              <span className="text-xs font-bold uppercase tracking-widest text-neutral-400 mb-1">On this page</span>
              {tocItems.map((heading) => {
                const id = slugify(heading);
                const isActive = activeId === id;
                return (
                  <a
                    key={heading}
                    href={`#${id}`}
                    className={`pl-3 border-l-2 text-sm transition-colors ${
                      isActive
                        ? 'border-[#04a3cc] text-black font-semibold'
                        : 'border-transparent text-neutral-500 font-medium hover:text-black'
                    }`}
                  >
                    {heading}
                  </a>
                );
              })}
            </div>
          </nav>

          <div className="max-w-2xl flex flex-col gap-12">
            <p className="text-base sm:text-lg leading-relaxed text-neutral-700">{intro}</p>

            {sections.map((section) => (
              <div key={section.heading} id={slugify(section.heading)} className="flex flex-col gap-4 scroll-mt-32">
                <h2 className="font-sans font-medium text-2xl sm:text-3xl text-black">{section.heading}</h2>
                {section.paragraphs.map((paragraph, i) => (
                  <p key={i} className="text-base sm:text-lg leading-relaxed text-neutral-700">
                    {paragraph}
                  </p>
                ))}
              </div>
            ))}

            <div id={slugify(CONTACT_HEADING)} className="flex flex-col gap-4 scroll-mt-32">
              <h2 className="font-sans font-medium text-2xl sm:text-3xl text-black">{CONTACT_HEADING}</h2>
              <p className="text-base sm:text-lg leading-relaxed text-neutral-700">
                {contactIntro} contact us at{' '}
                <a
                  href={`mailto:${contactEmail}`}
                  className="text-black underline underline-offset-4 decoration-black/30 hover:decoration-black transition-colors"
                >
                  {contactEmail}
                </a>
                .
              </p>
            </div>
          </div>
        </div>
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
