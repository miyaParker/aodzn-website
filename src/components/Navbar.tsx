'use client';

import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { usePathname } from 'next/navigation';
import { X, Sparkles, Home, Compass, Workflow, Briefcase, BookOpen, Circle, Users } from 'lucide-react';
import { createRipple } from '../lib/animations';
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
  // (no page of their own) are dropped. About and Events aren't part of the
  // CMS nav items at all, so they're spliced in directly, in the fixed
  // order product asked for: Home, About, Works, Journal, Events.
  const MEGA_MENU_ROUTES: Record<string, string> = { home: '/', works: '/works', journal: '/journal' };
  const findMegaNavItem = (key: string) => siteSettings.navItems.find((item) => item.href.replace(/^#/, '') === key);
  const megaMenuItems = (['home', 'about', 'works', 'journal', 'events'] as const)
    .map((key) => {
      if (key === 'about') return { label: 'About', href: '/about' };
      if (key === 'events') return { label: 'Events', href: '/about/events' };
      const item = findMegaNavItem(key);
      return item ? { ...item, href: MEGA_MENU_ROUTES[key] } : null;
    })
    .filter((item): item is { label: string; href: string } => item !== null);
  // All destination links, plus the Show Reel action, fit comfortably in
  // one column together. Each item keeps its original index so
  // hover-swatch gradients and stagger delays stay tied to absolute
  // position.
  const megaMenuColumnOne = megaMenuItems.map((item, index) => ({ item, index }));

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
          isScrolled
            ? 'py-3.5 bg-white/70 backdrop-blur-md border-b border-black/5'
            : 'py-6 bg-transparent'
        } ${hideForSection && !mobileMenuOpen ? '-translate-y-full pointer-events-none' : 'translate-y-0'}`}
      >
        <div className="px-8 xl:px-16 flex items-center justify-between">
          {/* Logo */}
          <a
            href={isHome ? '#home' : '/'}
            onClick={scrollToHome}
            className="group flex items-center"
          >
            {siteSettings.logo && (
              <img
                src={siteSettings.logo}
                alt={siteSettings.logoAlt}
                className="h-7 sm:h-8 w-auto"
                style={{
                  filter:
                    (isCaseStudy && !isScrolled) || mobileMenuOpen ? 'brightness(0) invert(1)' : 'brightness(0)',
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
              light={mobileMenuOpen}
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            />
          </div>

          {/* Mobile Menu Button */}
          <div className="flex items-center gap-2 md:hidden">
            <MenuToggle
              open={mobileMenuOpen}
              light={mobileMenuOpen}
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            />
          </div>
        </div>
      </header>

      {/* Mega menu — a full-screen, full-height takeover rather than a
          floating panel. The page is fully hidden behind it while open.
          Content splits into 3 columns on large screens: two of nav links,
          one of contact/social info, with a full-width bar pinned to the
          very bottom for the wordmark and primary CTA. */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            key="mega-menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.45, ease: EASE }}
            className="fixed inset-0 z-30 h-full bg-black text-white flex flex-col overflow-y-auto"
          >
            <div className="flex-1 grid grid-cols-1 lg:grid-cols-2 gap-x-12 items-start w-full px-6 sm:px-10 lg:px-16 xl:px-24 pt-28 sm:pt-32">
              <nav className="flex flex-col">
                {megaMenuColumnOne.map(({ item, index }) => {
                  const isActive = index === activeMegaIndex;
                  return (
                    <motion.a
                      key={item.label}
                      href={item.href}
                      onClick={() => setMobileMenuOpen(false)}
                      onMouseEnter={() => setHoveredMegaIndex(index)}
                      onMouseLeave={() => setHoveredMegaIndex(null)}
                      initial={{ opacity: 0, y: 16 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.5, delay: index * 0.05, ease: EASE }}
                      className={`group py-3 sm:py-4 font-display uppercase text-7xl sm:text-8xl lg:text-6xl xl:text-7xl leading-tight transition-colors duration-300 flex items-center gap-6 ${
                        isActive ? 'text-[#04a3cc]' : 'text-white hover:text-neutral-400'
                      }`}
                    >
                      {item.label}
                      <NavItemSwatch label={item.label} index={index} />
                    </motion.a>
                  );
                })}
                <motion.button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onOpenShowreel();
                  }}
                  onMouseEnter={() => setHoveredMegaIndex(megaMenuItems.length)}
                  onMouseLeave={() => setHoveredMegaIndex(null)}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: megaMenuItems.length * 0.05, ease: EASE }}
                  className="group py-3 sm:py-4 text-left font-display uppercase text-7xl sm:text-8xl lg:text-6xl xl:text-7xl leading-tight text-white hover:text-neutral-400 transition-colors duration-300 flex items-center gap-6"
                >
                  {siteSettings.navbarShowreelLabel}
                  <span
                    aria-hidden="true"
                    className="shrink-0 flex items-center justify-center w-0 h-11 sm:h-12 rounded-lg overflow-hidden opacity-0 scale-90 group-hover:w-11 sm:group-hover:w-12 group-hover:opacity-100 group-hover:scale-100 transition-all duration-300 ease-out"
                    style={{ background: NAV_PREVIEW_GRADIENTS[megaMenuItems.length % NAV_PREVIEW_GRADIENTS.length] }}
                  >
                    <Sparkles className="w-5 h-5 sm:w-6 sm:h-6 text-white shrink-0" strokeWidth={1.75} />
                  </span>
                </motion.button>
              </nav>

              {/* Preview panel — shows what to expect on whichever
                  destination is currently hovered (falling back to the
                  current page), using the same gradient/icon pairing as
                  each link's own inline hover swatch. Desktop-only, since
                  hover has no equivalent on touch. */}
              <div
                className="hidden lg:flex flex-col justify-end aspect-[4/5] rounded-2xl overflow-hidden p-8"
                style={{ background: NAV_PREVIEW_GRADIENTS[megaPreviewIndex % NAV_PREVIEW_GRADIENTS.length] }}
              >
                <MegaPreviewIcon className="w-12 h-12 text-white mb-4" strokeWidth={1.5} />
                <span className="font-display uppercase text-xl text-white">{megaPreviewLabel}</span>
                <p className="mt-2 text-sm text-white/70 leading-snug">{megaPreviewDescription}</p>
              </div>
            </div>

            {/* Full-width bar pinned to the bottom of the screen. */}
            <div className="w-full flex items-center justify-between gap-6 px-6 sm:px-10 lg:px-16 xl:px-24 pt-10 sm:pt-14 pb-10 sm:pb-16 mt-16 sm:mt-24">
              {siteSettings.logo && (
                <img
                  src={siteSettings.logo}
                  alt={siteSettings.logoAlt}
                  className="h-6 sm:h-7 w-auto"
                  style={{ filter: 'brightness(0) invert(1)' }}
                />
              )}
              <CtaButton
                label={siteSettings.navbarCtaLabel}
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenContact();
                }}
                size="sm"
                variant="light"
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}