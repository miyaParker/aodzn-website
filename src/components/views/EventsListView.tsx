'use client';

import { useState } from 'react';
import { motion } from 'motion/react';
import Link from 'next/link';
import Navbar from '../Navbar';
import Footer from '../Footer';
import ContactModal from '../ContactModal';
import CustomCursor from '../CustomCursor';
import { SpeakingEventCard, EASE } from './AboutView';
import { HomePageContent, SiteSettings, SpeakingEvent } from '../../types';

interface EventsListViewProps {
  siteSettings: SiteSettings;
  footerCta: HomePageContent['footerCta'];
  contactModalContent: HomePageContent['contactModal'];
  events: SpeakingEvent[];
}

// The full-list counterpart to the About page's Speaking & Seminars
// carousel (capped there at 4 cards) — same dark event card, laid out as a
// plain grid instead of a horizontal scroll since there's no peek effect to
// preserve on a dedicated listing page.
export default function EventsListView({ siteSettings, footerCta, contactModalContent, events }: EventsListViewProps) {
  const [contactOpen, setContactOpen] = useState(false);
  // Only one event's recap can be open at a time — tracked here (rather
  // than inside each card) so the navbar can be hidden behind it.
  const [openRecapId, setOpenRecapId] = useState<string | null>(null);

  return (
    <div className="relative min-h-screen bg-[#FFFFFF] text-[#111111] antialiased selection:bg-black selection:text-white">
      <CustomCursor />

      {!openRecapId && (
        <Navbar siteSettings={siteSettings} onOpenContact={() => setContactOpen(true)} onOpenShowreel={() => {}} />
      )}

      <main className="relative z-10 pt-28 pb-16 px-5 xl:px-16">
        <nav aria-label="Breadcrumb" className="text-xs uppercase tracking-widest text-neutral-500 mb-8">
          <Link href="/" className="hover:text-black transition-colors">Home</Link>
          <span className="mx-2">/</span>
          <Link href="/about" className="hover:text-black transition-colors">About</Link>
          <span className="mx-2">/</span>
          <span className="text-black">Events</span>
        </nav>

        <div className="w-full text-center">
          <h1 className="font-display font-medium text-7xl sm:text-9xl lg:text-[10rem] leading-[0.95] text-black">
            <span className="block overflow-hidden">
              <motion.span
                className="block"
                initial={{ y: '100%', opacity: 0 }}
                animate={{ y: '0%', opacity: 1 }}
                transition={{ duration: 0.9, ease: EASE }}
              >
                Every talk, panel,
              </motion.span>
            </span>
            <span className="block overflow-hidden">
              <motion.span
                className="block"
                initial={{ y: '100%', opacity: 0 }}
                animate={{ y: '0%', opacity: 1 }}
                transition={{ duration: 0.9, delay: 0.1, ease: EASE }}
              >
                and workshop.
              </motion.span>
            </span>
          </h1>
        </div>

        <div className="mt-14 grid grid-cols-1 lg:grid-cols-2 gap-x-6 gap-y-14 w-full mx-auto">
          {events.map((event, i) => (
            <SpeakingEventCard
              key={event.id}
              event={event}
              delay={(i % 2) * 0.06}
              variant="grid"
              isRecapOpen={openRecapId === event.id}
              onOpenRecap={() => setOpenRecapId(event.id)}
              onCloseRecap={() => setOpenRecapId(null)}
            />
          ))}

          {events.length === 0 && (
            <p className="col-span-full text-center text-neutral-500 py-20">No events to show yet — check back soon.</p>
          )}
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
