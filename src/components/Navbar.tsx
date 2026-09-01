'use client';

import React, { useEffect, useState } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'motion/react';
import { usePathname } from 'next/navigation';
import { X, Sparkles, Home, Compass, Workflow, Briefcase, BookOpen, Circle, Users, GraduationCap } from 'lucide-react';
import { createRipple } from '../lib/animations';
import { sanityImageDimensions } from '../sanity/lib/image';
import { NavLink, SiteSettings } from '../types';
import CtaButton from './CtaButton';

const EASE = [0.76, 0, 0.24, 1] as const;

// Nav items have no per-item image in the data model, so the hover swatch
// pairs a small illustrative icon (matched by keyword against the item's
// label) with a gradient tile in the same radial-bloom-over-dark-base style
// already used for journal article cards.
const NAV_PREVIEW_GRADIENTS = [
  'radial-gradient(120% 120% at 20% 15%, #a78bfa 0%, transparent 55%), radial-gradient(100% 100% at 80% 80%, #f59e0b 0%, transparent 45%), linear-gradient(160deg, #3b0764, #1e1b4b 70%)',
  'radial-gradient(120% 120% at 20% 15%, #38bdf8 0%, transparent 55%), radial-gradient(100% 100% at 80% 80%, #1d4ed8 0%, transparent 45%), linear-gradient(160deg, #0c1a3d, #050914 70%)',
  'radial-gradient(120% 120% at 20% 15%, #fb7185 0%, transparent 55%), radial-gradient(100% 100% at 80% 80%, #f97316 0%, transparent 45%), linear-gradient(160deg, #4c0519, #1f0a10 70%)',
  'radial-gradient(120% 120% at 20% 15%, #34d399 0%, transparent 55%), radial-gradient(100% 100% at 80% 80%, #6366f1 0%, transparent 45%), linear-gradient(160deg, #022c22, #0f172a 70%)',
  'radial-gradient(120% 120% at 20% 15%, #f472b6 0%, transparent 55%), radial-gradient(100% 100% at 80% 80%, #8b5cf6 0%, transparent 45%), linear-gradient(160deg, #3b0764, #1e1b4b 70%)',
];

function getNavIcon(label: string) {
  const l = label.toLowerCase();
  if (l.includes('home') || l.includes('welcome')) return Home;
  if (l.includes('approach')) return Compass;
  if (l.includes('process')) return Workflow;
  if (l.includes('work')) return Briefcase;
  if (l.includes('journal') || l.includes('blog')) return BookOpen;
  if (l.includes('event') || l.includes('community')) return Users;
  if (l.includes('bootcamp')) return GraduationCap;
  return Circle;
}

// Short blurb shown under the icon in the mega menu's preview panel —
// keyed by keyword the same way getNavIcon is, so a CMS-renamed label
// still matches sensibly instead of falling through to nothing.
function getNavDescription(label: string) {
  const l = label.toLowerCase();
  if (l.includes('home') || l.includes('welcome')) return 'An overview of the studio and its work.';
  if (l.includes('approach')) return 'How each engagement is scoped and shaped.';
  if (l.includes('process')) return 'The steps a project moves through, start to finish.';
  if (l.includes('work')) return 'Case studies from recent client projects.';
  if (l.includes('journal') || l.includes('blog')) return 'Notes and essays on design and process.';
  if (l.includes('about')) return 'Who’s behind the studio, and how it works.';
  if (l.includes('bootcamp')) return 'A hands-on design bootcamp, on its own site.';
  if (l.includes('event') || l.includes('community')) return 'Talks, panels, and other community engagements.';
  return 'A closer look at recent work in motion.';
}

// Small hover swatch — an icon-on-gradient tile that reveals inline next to
// the label, rather than a floating preview box. Keeping it inside the row
// means it's guaranteed to stay within the panel's own bounds.
function NavItemSwatch({ label, index }: { label: string; index: number }) {
  const Icon = getNavIcon(label);
  return (
    <span
      aria-hidden="true"
      className="shrink-0 flex items-center justify-center w-0 h-11 sm:h-12 rounded-lg overflow-hidden opacity-0 scale-90 group-hover:w-11 sm:group-hover:w-12 group-hover:opacity-100 group-hover:scale-100 transition-all duration-300 ease-out"
      style={{ background: NAV_PREVIEW_GRADIENTS[index % NAV_PREVIEW_GRADIENTS.length] }}
    >
      <Icon className="w-5 h-5 sm:w-6 sm:h-6 text-white shrink-0" strokeWidth={1.75} />
    </span>
  );
}

// A staggered two-bar mark reads less like a stock hamburger icon and more
// like a deliberate wordmark-adjacent glyph — paired with a text label, the
// way the toggle is drawn in the reference.
function MenuToggle({ open, onClick, light }: { open: boolean; onClick: () => void; light?: boolean }) {
  return (
    <button
      onClick={onClick}
      className={`flex items-center gap-2.5 ${light ? 'text-white' : 'text-black'} hover:opacity-70 transition-opacity cursor-pointer`}
      aria-label="Toggle Navigation"
    >
      <span className="text-sm sm:text-base font-medium">{open ? 'Close' : 'Menu'}</span>
      <span className="relative w-6 h-6 shrink-0">
        <AnimatePresence mode="wait" initial={false}>
          {open ? (
            <motion.span
              key="close"
              initial={{ opacity: 0, rotate: -90, scale: 0.6 }}
              animate={{ opacity: 1, rotate: 0, scale: 1 }}
              exit={{ opacity: 0, rotate: 90, scale: 0.6 }}
              transition={{ duration: 0.25, ease: EASE }}
              className="absolute inset-0 flex items-center justify-center"
            >
              <X className="w-5 h-5" strokeWidth={2.5} />
            </motion.span>
          ) : (
            <motion.span
              key="menu"
              initial={{ opacity: 0, rotate: 90, scale: 0.6 }}
              animate={{ opacity: 1, rotate: 0, scale: 1 }}
              exit={{ opacity: 0, rotate: -90, scale: 0.6 }}
              transition={{ duration: 0.25, ease: EASE }}
              className="absolute inset-0 flex items-center justify-center"
            >
              <svg width="22" height="13" viewBox="0 0 22 13" fill="none">
                <rect width="22" height="2.2" rx="1.1" fill="currentColor" />
                <rect x="8" y="10.3" width="14" height="2.2" rx="1.1" fill="currentColor" />
              </svg>
            </motion.span>
          )}
        </AnimatePresence>
      </span>
    </button>
  );
}

interface NavbarProps {
  siteSettings: SiteSettings;
  onOpenContact: () => void;
  onOpenShowreel: () => void;
  // Lets a page swap in nav items that point at its own in-page sections
  // instead of the homepage's — e.g. a case study page links to its own
  // Overview/Challenge/Solution/Impact anchors rather than #home/#work.
  navItems?: NavLink[];
}

export default function Navbar({ siteSettings, onOpenContact, onOpenShowreel, navItems: navItemsProp }: NavbarProps) {
  const pathname = usePathname();
  const isHome = pathname === '/';
  // Case study pages open with a full-bleed colored hero directly under the
  // transparent navbar, so the logo needs to read white there instead of
  // the black mark used everywhere else, and their nav items scroll within
  // the page instead of navigating back to the homepage.
  const isCaseStudy = /^\/works\/.+/.test(pathname ?? '');
  // The About page passes its own #story/#services/#community nav items
  // (see AboutView.tsx) — same in-page-scroll treatment as a case study's
  // #overview/#challenge/etc, just without the case study's dark-hero logo
  // swap, since the About hero opens on a plain white background.
  const isAboutPage = pathname === '/about';
  const scrollsInPage = isHome || isCaseStudy || isAboutPage;
  const [activeSection, setActiveSection] = useState('home');
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [hideForSection, setHideForSection] = useState(false);

  const navItems = navItemsProp ?? siteSettings.navItems;
  // The mega menu is a global, full-screen takeover — it should look the
  // same on every page, so it's always built from the site-wide nav items
  // rather than `navItems`, which case study / About pages override with
  // page-local in-page anchors (#overview, #story, ...) for the top pill
  // bar only. In the CMS data Home/Works/Journal are each stored as a
  // homepage anchor — #home, #works, #journal — so their href is swapped
  // for the actual route rather than the homepage section; Approach/Process
  // (no page of their own) are dropped. About, Events, Community, and
  // Bootcamp aren't part of the CMS nav items at all, so they're spliced in
  // directly, in the fixed order product asked for: Home, About, Works,
  // Journal, Events, Community, Bootcamp. Community points at the About
  // page's pinned Speaking/Mentorship/Bootcamp stack (same target the
  // footer's "Community Engagements" column and About page's own in-page
  // nav use); Bootcamp is a standalone external site rather than a page
  // this app owns, so it opens in a new tab.
  const MEGA_MENU_ROUTES: Record<string, string> = { home: '/', works: '/works', journal: '/journal' };
  const findMegaNavItem = (key: string) => siteSettings.navItems.find((item) => item.href.replace(/^#/, '') === key);
  type MegaMenuLinkItem = { label: string; href: string; external?: boolean };
  const megaMenuItems = (['home', 'about', 'works', 'journal', 'events', 'community', 'bootcamp'] as const)
    .map((key): MegaMenuLinkItem | null => {
      if (key === 'about') return { label: 'About', href: '/about' };
      if (key === 'events') return { label: 'Events', href: '/about/events' };
      if (key === 'community') return { label: 'Community', href: '/about#community-stack' };
      if (key === 'bootcamp') return { label: 'Bootcamp', href: 'https://bootcamp.aodzn.com', external: true };
      const item = findMegaNavItem(key);
      return item ? { ...item, href: MEGA_MENU_ROUTES[key] } : null;
    })
    .filter((item): item is MegaMenuLinkItem => item !== null);
  // Destination links plus the Show Reel action are split across two
  // columns (first half / second half) so the whole menu — including the
  // preview panel beside it — fits within one screen on medium/large
  // viewports instead of stacking into a single tall column that forces a
  // scroll. Each entry keeps its original absolute index so hover-swatch
  // gradients and stagger delays stay tied to position regardless of which
  // column it lands in.
  type MegaEntry = { label: string; index: number } & (
    | { type: 'link'; href: string; external?: boolean }
    | { type: 'button'; onClick: () => void }
  );
  const megaMenuEntries: MegaEntry[] = [
    ...megaMenuItems.map((item, index): MegaEntry => ({ type: 'link', label: item.label, href: item.href, external: item.external, index })),
    {
      type: 'button',
      label: siteSettings.navbarShowreelLabel,
      index: megaMenuItems.length,
      onClick: () => {
        setMobileMenuOpen(false);
        onOpenShowreel();
      },
    },
  ];
  const megaMenuColumnSplit = Math.ceil(megaMenuEntries.length / 2);
  const megaMenuColumns = [megaMenuEntries.slice(0, megaMenuColumnSplit), megaMenuEntries.slice(megaMenuColumnSplit)];

  // The preview panel shows what to expect on whichever destination is
  // currently hovered (falling back to the current page), reusing the
  // same gradient/icon pairing as each link's inline hover swatch so the
  // two stay consistent. The Show Reel action is treated as one entry past
  // the end of megaMenuItems, matching the index its own swatch already
  // uses above.
  const [hoveredMegaIndex, setHoveredMegaIndex] = useState<number | null>(null);
  // Picks the longest matching href rather than the first, so a nested
  // route like /about/events resolves to Events rather than the About
  // entry it also happens to start with.
  const activeMegaIndex = megaMenuItems.reduce((best, item, index) => {
    const matches =
      item.href === '/' ? pathname === '/' : pathname === item.href || (pathname?.startsWith(`${item.href}/`) ?? false);
    if (!matches) return best;
    return best === -1 || item.href.length > megaMenuItems[best].href.length ? index : best;
  }, -1);
  const megaPreviewIndex = hoveredMegaIndex ?? (activeMegaIndex >= 0 ? activeMegaIndex : 0);
  const megaPreviewIsShowreel = megaPreviewIndex === megaMenuItems.length;
  const megaPreviewLabel = megaPreviewIsShowreel
    ? siteSettings.navbarShowreelLabel
    : megaMenuItems[megaPreviewIndex].label;
  const MegaPreviewIcon = megaPreviewIsShowreel ? Sparkles : getNavIcon(megaMenuItems[megaPreviewIndex].label);
  const megaPreviewDescription = getNavDescription(megaPreviewIsShowreel ? 'showreel' : megaMenuItems[megaPreviewIndex].label);

  // Lock background scroll while the full-screen menu is open, since it
  // sits above the page rather than replacing it in the DOM.
  useEffect(() => {
    if (!mobileMenuOpen) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [mobileMenuOpen]);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Scroll-spy: highlights whichever section is crossing the middle band of
  // the viewport, so the pill follows scroll position, not just clicks.
  useEffect(() => {
    const sections = navItems
      .filter((item) => item.href.startsWith('#'))
      .map((item) => document.querySelector(item.href))
      .filter((el): el is Element => el !== null);
    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((entry) => entry.isIntersecting);
        if (visible.length === 0) return;
        const topMost = visible.reduce((a, b) => (a.boundingClientRect.top <= b.boundingClientRect.top ? a : b));
        setActiveSection(topMost.target.id);
      },
      { rootMargin: '-45% 0px -45% 0px', threshold: 0 }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  // The Portfolio ("Work") and Testimonials sections on the homepage, and
  // the About page's pinned community card stack, are all full-bleed
  // scrollytelling blocks — the fixed navbar competes with them visually, so
  // it slides out of the way for as long as any of them is in view and
  // returns once scrolled past. One observer tracks all three (whichever
  // exist on the current page); the navbar stays hidden as long as at least
  // one is still intersecting. Re-queried on route change (not gated to
  // isHome) since #community-stack only exists on /about.
  useEffect(() => {
    const targets = ['#works', '#testimonials', '#community-stack']
      .map((selector) => document.querySelector(selector))
      .filter((el): el is Element => el !== null);
    if (targets.length === 0) return;

    const intersecting = new Set<Element>();
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) intersecting.add(entry.target);
          else intersecting.delete(entry.target);
        });
        setHideForSection(intersecting.size > 0);
      },
      { threshold: 0.15 }
    );
    targets.forEach((target) => observer.observe(target));
    return () => observer.disconnect();
  }, [pathname]);

  // The logo always points home — off the homepage, let its href='/' do a
  // real navigation instead of smooth-scrolling to a #home that isn't there.
  const scrollToHome = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (!isHome) return;
    e.preventDefault();
    createRipple(e);
    const target = document.querySelector('#home');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
      setActiveSection('home');
      setMobileMenuOpen(false);
    }
  };

  // Nav items scroll in place on any page that owns the sections they point
  // at (home, and case study pages via their own navItems override) —
  // elsewhere they fall through to a real navigation back to the homepage.
  // Items whose href is a real route (e.g. /works) rather than a #anchor
  // always fall through to a normal navigation.
  const scrollToSection = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    if (!href.startsWith('#') || !scrollsInPage) return;
    e.preventDefault();
    createRipple(e);
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
      setActiveSection(href.substring(1));
      setMobileMenuOpen(false);
    }
  };

  return (
    <>
      <header
        id="navbar-header"
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-500 ${
          isScrolled && !mobileMenuOpen
            ? 'py-3.5 bg-white/70 backdrop-blur-md border-b border-black/5'
            : 'py-6 bg-transparent'
        } ${hideForSection && !mobileMenuOpen ? '-translate-y-full pointer-events-none' : 'translate-y-0'}`}
      >
        <div className="px-5 xl:px-16 flex items-center justify-between">
          {/* Logo */}
          <a
            href={isHome ? '#home' : '/'}
            onClick={scrollToHome}
            className="group flex items-center"
          >
            {siteSettings.logo && (
              <Image
                src={siteSettings.logo}
                alt={siteSettings.logoAlt}
                preload
                {...sanityImageDimensions(siteSettings.logo)}
                className="h-7 sm:h-8 w-auto"
                style={{
                  filter: isCaseStudy && !isScrolled && !mobileMenuOpen ? 'brightness(0) invert(1)' : 'brightness(0)',
                }}
              />
            )}
          </a>

          {/* Desktop Navigation — each tab is its own rounded segment with a
              small gap between, sitting inside the darker parent pill.
              Hidden while the full-screen mega menu is open so it doesn't
              compete with (or show through behind) the takeover. */}
          <nav
            className={`${mobileMenuOpen ? 'hidden' : 'hidden md:flex'} items-center gap-1 rounded-md bg-neutral-900 p-[0.2rem] text-xs tracking-normal font-bold capitalize`}
          >
            {navItems.map((item) => {
              const isAnchor = item.href.startsWith('#');
              const isActive = isAnchor
                ? activeSection === item.href.substring(1)
                : pathname?.startsWith(item.href);
              return (
                <a
                  key={item.label}
                  href={isAnchor ? (scrollsInPage ? item.href : `/${item.href}`) : item.href}
                  onClick={(e) => scrollToSection(e, item.href)}
                  className={`relative rounded-sm px-5 py-3 transition-colors duration-200 ${
                    isActive ? 'text-black' : 'bg-neutral-800 text-neutral-300 hover:text-white'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-pill"
                      className="absolute inset-0 rounded-sm bg-white"
                      transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                    />
                  )}
                  <span className="relative z-10">{item.label}</span>
                </a>
              );
            })}
          </nav>

          {/* Right cluster — menu button */}
          <div className="hidden lg:flex items-center gap-2">
            <MenuToggle
              open={mobileMenuOpen}
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              light={isCaseStudy && !isScrolled && !mobileMenuOpen}
            />
          </div>

          {/* Mobile Menu Button — visible up through the end of the tablet
              range (lg:hidden), matching the desktop trigger's hidden
              lg:flex above so exactly one is ever shown; md:hidden here
              used to leave a dead zone between md and lg with no trigger
              at all. */}
          <div className="flex items-center gap-2 lg:hidden">
            <MenuToggle
              open={mobileMenuOpen}
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              light={isCaseStudy && !isScrolled && !mobileMenuOpen}
            />
          </div>
        </div>
      </header>

      {/* Mega menu — a full-screen takeover on every breakpoint, always
          pinned to inset-0/h-screen so it fully covers the page underneath
          (rather than sizing to its own content) — otherwise, on a tall
          tablet viewport where the nav content is shorter than the screen,
          the homepage content behind would show through the gap below it.
          On medium/large screens the whole thing (two nav columns, preview
          panel, bottom bar) is capped to one viewport height with no
          scroll — nav labels use a vh-based clamp() so they shrink to fit
          rather than pushing the layout past h-screen. Smaller screens keep
          their own overflow-y-auto as a fallback for whenever the content
          runs taller than one viewport. */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            key="mega-menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.45, ease: EASE }}
            className="fixed inset-0 h-max z-30 bg-white text-black flex flex-col overflow-y-auto lg:overflow-hidden"
          >
            <div className="flex-1 lg:min-h-screen grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-x-0 lg:gap-x-10 xl:gap-x-16 gap-y-0 lg:items-center w-full px-5 xl:px-16 pt-24 sm:pt-28 lg:pt-20">
              {megaMenuColumns.map((column, columnIndex) => (
                <nav key={columnIndex} className="flex flex-col lg:col-span-3 lg:justify-center"
                style={{
                  paddingBottom: columnIndex === 1 ? '20px' : '0',
                }}
                >
                  {column.map((entry) => {
                      const isActive = entry.index === activeMegaIndex;
                      const className = `group py-2.5 sm:py-3 text-left font-display uppercase text-[clamp(1.75rem,6.5vh,3rem)] sm:text-[clamp(2.5rem,8.5vh,6.5rem)] lg:text-[clamp(3rem,9.5vh,6.5rem)] leading-[0.95] transition-colors duration-300 flex items-center gap-4 xl:gap-6 ${
                        isActive ? 'text-[#04a3cc]' : 'text-black hover:text-neutral-500'
                      }`;
                      const swatch = <NavItemSwatch label={entry.label} index={entry.index} />;
                      const motionProps = {
                        onMouseEnter: () => setHoveredMegaIndex(entry.index),
                        onMouseLeave: () => setHoveredMegaIndex(null),
                        initial: { opacity: 0, y: 16 },
                        animate: { opacity: 1, y: 0 },
                        transition: { duration: 0.5, delay: entry.index * 0.05, ease: EASE },
                        className,
                      };
                      if (entry.type === 'button') {
                        return (
                          <motion.button key={entry.label} onClick={entry.onClick} {...motionProps}>
                            {entry.label}
                            {swatch}
                          </motion.button>
                        );
                      }
                      return (
                        <motion.a
                          key={entry.label}
                          href={entry.href}
                          target={entry.external ? '_blank' : undefined}
                          rel={entry.external ? 'noopener noreferrer' : undefined}
                          onClick={() => setMobileMenuOpen(false)}
                          {...motionProps}
                        >
                          {entry.label}
                          {swatch}
                        </motion.a>
                      );
                    })}
                  </nav>
              ))}

              {/* Preview panel — shows what to expect on whichever
                  destination is currently hovered (falling back to the
                  current page), using the same gradient/icon pairing as
                  each link's own inline hover swatch. Desktop-only, since
                  hover has no equivalent on touch. Spans the remaining half
                  of the 12-col grid (nav columns take 3+3) so the whole
                  menu — including the preview panel — fits within one
                  screen instead of forcing a scroll. */}
              <div
                className="hidden lg:flex flex-col justify-between lg:col-span-6 lg:justify-self-end aspect-[3/4] max-h-[52vh] rounded-2xl overflow-hidden p-6 xl:p-8"
                style={{ background: NAV_PREVIEW_GRADIENTS[megaPreviewIndex % NAV_PREVIEW_GRADIENTS.length] }}
              >
                <p className="text-sm text-white/85 leading-snug max-w-[14rem]">{megaPreviewDescription}</p>
                <div className="flex flex-col items-start gap-3">
                  <MegaPreviewIcon className="w-10 h-10 text-white" strokeWidth={1.5} />
                  <span className="text-base font-medium capitalize text-white/85 leading-snug">{megaPreviewLabel}</span>
                </div>
              </div>
            </div>

            {/* Full-width bar pinned to the bottom of the screen — logo is
                hidden on mobile (CTA alone is enough there); from sm up, CTA
                stacks under the logo rather than squeezing beside it, since
                size="lg" text is meant to run large. */}
            <div className="w-full flex flex-col items-start gap-6 sm:flex-row sm:items-center sm:justify-between px-5 xl:px-16 pt-6 sm:pt-8 pb-6 sm:pb-8 lg:mt-0">
              {siteSettings.logo && (
                <Image
                  src={siteSettings.logo}
                  alt={siteSettings.logoAlt}
                  {...sanityImageDimensions(siteSettings.logo)}
                  className="hidden sm:block h-6 sm:h-7 w-auto"
                  style={{ filter: 'brightness(0)' }}
                />
              )}
              <CtaButton
                label={siteSettings.navbarCtaLabel}
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenContact();
                }}
                size="lg"
                variant="dark"
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}