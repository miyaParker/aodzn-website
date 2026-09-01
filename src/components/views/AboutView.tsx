'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { AnimatePresence, motion, MotionValue, useScroll, useTransform } from 'motion/react';
import Link from 'next/link';
import { MapPin, Rocket, Target, TrendingUp, X } from 'lucide-react';
import Navbar from '../Navbar';
import Footer from '../Footer';
import ContactModal from '../ContactModal';
import MentorshipModal from '../MentorshipModal';
import GrowRevealCard from '../GrowRevealCard';
import Tag from '../Tag';
import CtaButton from '../CtaButton';
import CustomCursor from '../CustomCursor';
import { applyMagneticEffect } from '../../lib/animations';
import { CommunityItem, CommunityStack } from '../CommunityCarousel';
import { AboutGalleryImage, AboutPageContent, AboutServiceItem, BootcampStat, HomePageContent, MentorshipStat, MentorshipTestimonial, SiteSettings, SpeakingEvent } from '../../types';
import JournalListView from './JournalListView';

export const EASE = [0.76, 0, 0.24, 1] as const;

// The rest are still Unsplash placeholders — swap for real photos once
// available. Every image is the same height; the staggered look comes from
// each one's own top margin, not from varying box heights, so the row reads
// as a shuffled photo wall. `position` overrides the default center crop for
// object-cover, for images where the subject isn't centered in frame.
// Shown only until Sanity's `aboutPage.gallery.images` has entries.
const FALLBACK_GALLERY_IMAGES: AboutGalleryImage[] = [
  { src: '/abdul.jpeg', alt: 'Abdul', focalPosition: 'center 68%' },
  { src: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=800&q=80', alt: 'Group portrait' },
  { src: 'https://images.unsplash.com/photo-1543269865-cbf427effbad?auto=format&fit=crop&w=800&q=80', alt: 'Creative studio work' },
  { src: 'https://images.unsplash.com/photo-1493612276216-ee3925520721?auto=format&fit=crop&w=800&q=80', alt: 'Workspace flat lay' },
  { src: 'https://images.unsplash.com/photo-1541746972996-4e0b0f43e02a?auto=format&fit=crop&w=800&q=80', alt: 'Portrait, candid' },
  { src: 'https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&w=800&q=80', alt: 'Candid smile' },
];

// Staggered top-margin per position — purely a layout rhythm, not editorial
// content, so it stays in code and cycles by index regardless of how many
// images the CMS provides.
const GALLERY_OFFSETS = ['mt-0', 'mt-16 sm:mt-20', 'mt-6 sm:mt-8', 'mt-20 sm:mt-24', 'mt-2 sm:mt-3', 'mt-12 sm:mt-14'];

const MARQUEE_WORDS = [
  'PRODUCT DESIGN',
  'BRAND STRATEGY',
  'DESIGN SYSTEMS',
  'MOTION',
  'UI ENGINEERING',
  'ZERO TO ONE',
  'CREATIVE DIRECTION',
];

// Free Unsplash placeholders (same convention as GALLERY_IMAGES/
// FALLBACK_SPEAKING_EVENTS above) — shown only behind whichever card is
// active, under a dark scrim so the white title/description stay legible.
// Shown only until Sanity's `aboutPage.services.items` has entries.
const FALLBACK_SERVICES: AboutServiceItem[] = [
  {
    number: '01',
    name: 'Product Thinking',
    description:
      'I make complex products easier to understand, navigate, and use — working through the problem before I touch the interface.',
    image: 'https://images.unsplash.com/photo-1493612276216-ee3925520721?auto=format&fit=crop&w=1200&q=80',
  },
  {
    number: '02',
    name: 'Visual Craft',
    description:
      'I make digital experiences feel clear, expressive, and considered — using typography, motion, and detail with intent.',
    image: 'https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&w=1200&q=80',
  },
  {
    number: '03',
    name: 'Brand Instinct',
    description:
      'I make products feel distinctive and true to who they are — carrying the identity through beyond the logo.',
    image: 'https://images.unsplash.com/photo-1543269865-cbf427effbad?auto=format&fit=crop&w=1200&q=80',
  },
];

// Unsplash placeholders, same convention as GALLERY_IMAGES/SERVICES above —
// swap for real photos once available. Kept editorial (image + a short,
// reflective line) rather than a "fun facts" grid.
const PERSONAL_INTERESTS = [
  {
    label: 'Photography',
    caption: 'A habit of noticing light and the corners most people walk past.',
    image: 'https://images.unsplash.com/photo-1519638399535-1b036603ac77?auto=format&fit=crop&w=800&q=80',
  },
  {
    label: 'Objects',
    caption: "Well-made things that don't need to announce themselves.",
    image: 'https://images.unsplash.com/photo-1487014679447-9f8336841d58?auto=format&fit=crop&w=800&q=80',
  },
  {
    label: 'Travel',
    caption: 'New cities, taken in mostly on foot.',
    image: 'https://images.unsplash.com/photo-1488646953014-85cb44e25828?auto=format&fit=crop&w=800&q=80',
  },
  {
    label: 'Books',
    caption: "Fewer than I'd like — but the ones that stick are usually about how people and systems actually work.",
    image: 'https://images.unsplash.com/photo-1481627834876-b7833e8f5570?auto=format&fit=crop&w=800&q=80',
  },
];

const JOURNEY = [
  {
    year: '2015',
    role: 'Junior Product Designer',
    org: 'Freelance & Early Career',
    blurb: 'Cut my teeth designing interfaces for local startups, learning that good design is judged by whether people use it — not how it looks in a portfolio.',
    accent: '#f2fafc',
  },
  {
    year: '2018',
    role: 'Product Designer',
    org: 'Fintech & Mobility Startups',
    blurb: 'Shipped wallets, ride-hailing apps, and dashboards for fast-moving teams — learned to design under real constraints: time, engineering, and users who never read onboarding screens.',
    accent: '#e6f6fa',
  },
  {
    year: '2021',
    role: 'Senior Product Designer',
    org: 'Cross-industry Clients',
    blurb: 'Took ownership of end-to-end product experiences, from discovery through launch, for clients across fintech, health, and logistics.',
    accent: '#f2fafc',
  },
  {
    year: 'Today',
    role: 'Senior Creative Product Designer',
    org: 'AODZN',
    blurb: 'Partnering directly with founders and product teams to turn ambiguous problems into products people actually enjoy using.',
    accent: '#e6f6fa',
  },
];

const PRINCIPLES = [
  {
    icon: Target,
    title: 'Clarity over cleverness',
    description: "If a user has to think about the interface, the interface has already failed.",
    accent: '#f59e0b',
  },
  {
    icon: TrendingUp,
    title: 'Design is a business tool',
    description: 'Every pixel should be traceable back to a metric someone in the business actually cares about.',
    accent: '#A5CD04',
  },
  {
    icon: Rocket,
    title: 'Ship, then sharpen',
    description: 'Momentum beats perfection — get it in front of real users, then iterate with evidence instead of opinions.',
    accent: '#10b981',
  },
];

// Wraps its child in gsap's cursor-follow effect (already written for this
// purpose in lib/animations but unused elsewhere) — the wrapper carries the
// gsap transform while the child keeps its own independent framer-motion
// transform, so the two never fight over the same style property.
function Magnetic({ children, className }: { children: React.ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    return applyMagneticEffect(el);
  }, []);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}

export function SectionEyebrow({ text, dark = false }: { text: string; dark?: boolean }) {
  return (
    <p className={`text-sm font-bold uppercase tracking-wider overflow-hidden mb-3 ${dark ? 'text-white/50' : 'text-neutral-500'}`}>
      <motion.span
        className="block"
        initial={{ y: '100%', opacity: 0 }}
        whileInView={{ y: '0%', opacity: 1 }}
        viewport={{ once: true, amount: 0 }}
        transition={{ duration: 0.7, ease: EASE }}
      >
        {text}
      </motion.span>
    </p>
  );
}

export function RevealLine({ text, delay = 0 }: { text: string; delay?: number }) {
  return (
    <span className="block overflow-hidden">
      <motion.span
        className="block"
        initial={{ y: '100%', opacity: 0 }}
        whileInView={{ y: '0%', opacity: 1 }}
        viewport={{ once: true, amount: 0 }}
        transition={{ duration: 0.8, ease: EASE, delay }}
      >
        {text}
      </motion.span>
    </span>
  );
}

// Mirrors the journal page's hero exactly: centered, breadcrumb-led, the
// same size tokens (text-7xl/9xl/10rem, natural case, no uppercase forcing),
// with `animate` (not `whileInView`) since it's the first thing on the page.
function AboutHero({ content }: { content?: AboutPageContent['hero'] }) {
  const headlineLine1 = content?.headlineLine1 || 'Design that earns';
  const headlineLine2 = content?.headlineLine2 || 'its keep.';
  const intro =
    content?.intro ||
    'I turn ambiguous problems into products people actually use, businesses can rely on, and teams are proud to put into the world.';

  return (
    <section className="relative px-5 xl:px-16 pb-16 sm:pb-20 overflow-hidden">
      <div className="w-full text-center">
        <h1 className="font-display font-medium text-7xl sm:text-9xl lg:text-[10rem] leading-[0.95] text-black">
          <span className="block overflow-hidden">
            <motion.span
              className="block"
              initial={{ y: '100%', opacity: 0 }}
              animate={{ y: '0%', opacity: 1 }}
              transition={{ duration: 0.9, ease: EASE }}
            >
              {headlineLine1}
            </motion.span>
          </span>
          <span className="block overflow-hidden">
            <motion.span
              className="block"
              initial={{ y: '100%', opacity: 0 }}
              animate={{ y: '0%', opacity: 1 }}
              transition={{ duration: 0.9, delay: 0.1, ease: EASE }}
            >
              {headlineLine2}
            </motion.span>
          </span>
        </h1>

        <div className="mt-8 max-w-xl mx-auto overflow-hidden">
          <motion.p
            className="text-base sm:text-lg text-neutral-600 font-medium leading-relaxed"
            initial={{ y: '100%', opacity: 0 }}
            animate={{ y: '0%', opacity: 1 }}
            transition={{ duration: 0.9, delay: 0.2, ease: EASE }}
          >
            {intro}
          </motion.p>
        </div>
      </div>
    </section>
  );
}

// Staggered as variants off the row's own intersection, rather than each
// image watching the viewport individually — with `offset` pushing some
// images down by as much as mt-24, a tall/low image's own bounding box can
// cross the 30%-visible threshold much later than its neighbors, which read
// as that image being "missing" until extra scrolling. Checking the row as
// a whole (its bounding box is the union of every image) is what one image's
// offset can't skew.
const galleryRowVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08 } },
};
const galleryItemVariants = {
  hidden: { opacity: 0, y: 48 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: EASE } },
};

// Not pinned/scroll-jacked like the journey track further down the page —
// this section just flows in normal scroll, with the row drifting rightward
// as it passes through the viewport (scroll progress mapped straight to x).
function IntroGallery({ images }: { images?: AboutGalleryImage[] }) {
  const galleryImages = images?.length ? images : FALLBACK_GALLERY_IMAGES;
  const sectionRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });
  const x = useTransform(scrollYProgress, [0, 1], ['-10%', '10%']);

  return (
    <section ref={sectionRef} className="relative w-full overflow-hidden bg-white py-10 sm:py-14">
      <motion.div
        style={{ x }}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        variants={galleryRowVariants}
        className="flex items-start gap-3 sm:gap-5 px-5 xl:px-16 will-change-transform"
      >
        {galleryImages.map((img, i) => (
          <motion.div
            key={img.src}
            variants={galleryItemVariants}
            className={`relative shrink-0 w-36 sm:w-52 lg:w-64 h-64 sm:h-80 lg:h-[26rem] ${GALLERY_OFFSETS[i % GALLERY_OFFSETS.length]} overflow-hidden rounded-sm bg-neutral-100`}
          >
            <Image
              src={img.src}
              alt={img.alt || ''}
              fill
              {...(i === 0 ? { preload: true } : { loading: 'lazy' as const })}
              sizes="(max-width: 640px) 144px, (max-width: 1024px) 208px, 256px"
              className="object-cover"
              style={img.focalPosition ? { objectPosition: img.focalPosition } : undefined}
            />
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}

function SkillsMarquee({ words }: { words: string[] }) {
  const track = [...words, ...words];
  return (
    <div className="relative w-full overflow-hidden border-y border-black/10 bg-black py-4 sm:py-6">
      <motion.div
        className="flex whitespace-nowrap will-change-transform"
        animate={{ x: ['0%', '-50%'] }}
        transition={{ duration: 26, repeat: Infinity, ease: 'linear' }}
      >
        {track.map((word, i) => (
          <span
            key={`${word}-${i}`}
            className="flex items-center gap-6 sm:gap-10 px-6 sm:px-10 font-display font-medium uppercase text-3xl sm:text-5xl text-white shrink-0"
          >
            {word}
            <span aria-hidden="true" className="w-2.5 h-2.5 rounded-full bg-[#A5CD04]" />
          </span>
        ))}
      </motion.div>
    </div>
  );
}

// Each word starts dim and brightens to its resting color (black, or
// neutral-500 for the de-emphasized phrases) as the paragraph scrolls
// through view — a progress-driven reveal rather than the single
// whileInView fade used elsewhere on this page.
// Shown only until Sanity's `aboutPage.story.paragraph` is filled in.
const FALLBACK_STORY_PARAGRAPH =
  "I started with brand. Product design made me look closer — at people, problems, and purpose. Today, I work where visual craft meets product thinking, turning good ideas into experiences that work as well as they look.";

// Same floating-sticker treatment as the old bio section's tags — scattered
// around the text rather than in a fixed column, so positions are just
// loose corner/edge percentages instead of a tight grid.
// Anchored to the paragraph block's own corners/edges, then pushed out by a
// percentage of each tag's own size (not the parent's) — that keeps them
// clear of the text regardless of how many lines it wraps to, rather than
// the fixed percent-of-parent offsets that put them mid-sentence before.
// Pale tints of the site's own accent hues (#04a3cc, #f59e0b, #A5CD04) —
// same convention SERVICES uses above — rather than the full-saturation
// colors, so the stickers read as soft accents next to the black text.
// Only the `word` is editorial (from `aboutPage.story.tags`, matched by
// index) — color/corner placement stays in code since it's styling, not
// content, and always expects exactly 3 entries.
const FALLBACK_STORY_TAGS = ['STRATEGY', 'PROTOTYPES', 'PIXELS'];
const STORY_TAG_STYLES = [
  { bg: '#04a3cc', color: '#FFFFFF', corner: 'top-0 left-0 -translate-x-[35%] -translate-y-[35%]' },
  { bg: '#f59e0b', color: '#111111', corner: 'top-0 right-0 translate-x-[30%] -translate-y-[20%]' },
  { bg: '#A5CD04', color: '#111111', corner: 'bottom-0 left-0 -translate-x-[30%] translate-y-[25%]' },
];

function StoryWord({
  text,
  dim,
  progress,
  range,
}: {
  text: string;
  dim: boolean;
  progress: MotionValue<number>;
  range: [number, number];
}) {
  const opacity = useTransform(progress, range, [0.15, 1]);
  return (
    <motion.span style={{ opacity }} className={dim ? 'text-neutral-500' : 'text-black'}>
      {text}
    </motion.span>
  );
}

function StorySection({ paragraph, tags }: { paragraph?: string; tags?: string[] }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 0.9', 'end 0.3'],
  });

  const storyTokens = (paragraph || FALLBACK_STORY_PARAGRAPH).split(' ').map((text) => ({ text }));
  const storyTagWords = tags?.length ? tags : FALLBACK_STORY_TAGS;

  return (
    <section id="story" className="px-5 xl:px-16 py-20 sm:py-28">
      <div className="relative flex flex-col items-center text-center max-w-4xl mx-auto gap-6">
        <SectionEyebrow text="About Abdul" />
        <h2 className="sr-only">From brand design to product design, and back again.</h2>

        <div
          ref={containerRef}
          className="flex flex-col gap-6 font-display font-medium text-4xl sm:text-5xl lg:text-6xl uppercase leading-[1.1]"
        >
          <p className="flex flex-wrap justify-center gap-x-2.5 gap-y-1">
            {storyTokens.map((token, i) => (
              <StoryWord
                key={i}
                text={token.text}
                dim={false}
                progress={scrollYProgress}
                range={[i / storyTokens.length, (i + 1) / storyTokens.length]}
              />
            ))}
          </p>
        </div>

        {storyTagWords.map((word, i) => {
          const style = STORY_TAG_STYLES[i % STORY_TAG_STYLES.length];
          const rotate = (i - 1) * 12;
          return (
            <div key={word} className={`hidden lg:block absolute ${style.corner}`}>
              <Tag
                bgColor={style.bg}
                textColor={style.color}
                size="md"
                rotate={rotate}
                initialRotate={rotate}
                hoverRotate={0}
                delay={i * 0.1}
                trigger="inView"
                float
                style={{ animationDelay: `${i * 0.6}s` }}
              >
                {word}
              </Tag>
            </div>
          );
        })}
      </div>
    </section>
  );
}

// Title up top, plain text cards in a row below — unlike the
// sticky-left/scrolling-right layout this replaced, nothing here is
// scroll-jacked or measured via JS.
function ServicesSection({ content }: { content?: AboutPageContent['services'] }) {
  // First card is active by default; hovering any card makes it the active
  // one instead (and it stays that way until another card is hovered —
  // not a hover-only reveal that reverts on mouse-leave).
  const [activeIndex, setActiveIndex] = useState(0);
  const services = content?.items?.length ? content.items : FALLBACK_SERVICES;
  const eyebrowLabel = content?.eyebrowLabel || 'Services';
  const heading = content?.heading || 'Where I add value.';
  const intro =
    content?.intro ||
    "Whether you're starting from a blank page or refining something that already works, these are the three areas clients bring me in for most often.";

  return (
    <section id="services" className="relative w-full bg-white text-black px-5 xl:px-16 py-20">
      <div className="max-w-2xl">
        <SectionEyebrow text={eyebrowLabel} />
        <h2 className="font-display font-medium text-5xl sm:text-6xl lg:text-7xl uppercase leading-[0.95] text-black">
          <RevealLine text={heading} />
        </h2>

        <div className="mt-4 overflow-hidden">
          <motion.p
            className="max-w-xl text-sm sm:text-base leading-relaxed text-neutral-600 font-medium"
            initial={{ y: '30%', opacity: 0 }}
            whileInView={{ y: '0%', opacity: 1 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7, ease: EASE }}
          >
            {intro}
          </motion.p>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4 mt-12 sm:mt-16">
        {services.map((service, i) => (
          <ServiceCard
            key={service.number}
            service={service}
            delay={i * 0.08}
            isActive={i === activeIndex}
            onHover={() => setActiveIndex(i)}
          />
        ))}
      </div>
    </section>
  );
}

// Same "grow from center" clip-path reveal GrowRevealCard uses for
// Works/journal cards and mentee stories, sized as a fraction of the card's
// own box rather than GrowRevealCard's fixed aspect ratio — these cards are
// height-clamped (min-h-[380px]/[540px]), not aspect-ratio-driven, so a
// dedicated wrapper matches the same inset-percentage trick without forcing
// an aspect box that would fight the clamp.
const CARD_CLIP_HIDDEN = 'inset(25% 31.25% 25% 31.25%)';
const CARD_CLIP_FULL = 'inset(0% 0% 0% 0%)';

function ServiceCard({
  service,
  delay,
  isActive,
  onHover,
}: {
  service: AboutServiceItem;
  delay: number;
  isActive: boolean;
  onHover: () => void;
}) {
  // IntersectionObserver on the (unclipped) wrapper, not framer's
  // whileInView on the clipped element itself — same reasoning as
  // GrowRevealCard: a clip-path that starts at near-zero visible area can
  // read as "not intersecting" to the observer driving its own reveal,
  // deadlocking it permanently hidden in some engines.
  const wrapperRef = useRef<HTMLDivElement>(null);
  const [revealed, setRevealed] = useState(false);

  useEffect(() => {
    const el = wrapperRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setRevealed(true);
          observer.disconnect();
        }
      },
      { threshold: 0, rootMargin: '0px 0px 200px 0px' }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={wrapperRef} className="overflow-hidden rounded-md">
      <motion.div
        initial={{ clipPath: CARD_CLIP_HIDDEN, opacity: 0 }}
        animate={revealed ? { clipPath: CARD_CLIP_FULL, opacity: 1 } : undefined}
        transition={{ duration: 0.6, ease: EASE, delay }}
        onMouseEnter={onHover}
        onFocus={onHover}
        className={`relative isolate min-h-[380px] sm:min-h-[540px] flex flex-col justify-between gap-3 p-8 border transition-colors duration-300 ${
          isActive ? 'border-transparent' : 'border-black/10'
        }`}
      >
        {/* Always rendered (not mounted only when active) so the browser has
            it cached before the first hover, then just cross-fades in — a
            dark scrim keeps the white title/description legible over it. */}
        <Image
          src={service.image}
          alt=""
          fill
          loading="lazy"
          sizes="(max-width: 640px) 100vw, 33vw"
          className={`-z-10 object-cover transition-opacity duration-300 ${
            isActive ? 'opacity-100 blur-sm' : 'opacity-0 blur-none'
          }`}
        />
        <div
          aria-hidden="true"
          className={`absolute inset-0 -z-10 bg-black/45 transition-opacity duration-300 ${
            isActive ? 'opacity-100' : 'opacity-0'
          }`}
        />

        <h3
          className={`font-semibold text-2xl sm:text-2xl tracking-tight uppercase leading-[0.95] transition-colors duration-300 ${
            isActive ? 'text-white' : 'text-black'
          }`}
        >
          {service.name}
        </h3>
        <p
          className={`text-sm sm:text-base leading-relaxed font-medium transition-colors duration-300 ${
            isActive ? 'text-white/80' : 'text-neutral-600'
          }`}
        >
          {service.description}
        </p>
      </motion.div>
    </div>
  );
}

// A short, editorial beat after the community sections — not a "fun facts"
// list, just a few images and a line each on the things he pays attention
// to outside of client work. Mirrors ServicesSection's intro layout (eyebrow
// + headline + intro paragraph, max-w-2xl), then a plain image-and-caption
// grid rather than an overlay-label treatment, closer to how Works cards
// pair an image with text below it than to ServiceCard's hover tiles.
function BeyondScreenSection() {
  return (
    <section id="beyond" className="relative w-full bg-white text-black px-5 xl:px-16 py-20 sm:py-28">
      <div className="max-w-2xl">
        <SectionEyebrow text="Beyond the Screen" />
        <h2 className="font-display font-medium text-5xl sm:text-6xl lg:text-7xl uppercase leading-[0.95] text-black">
          <RevealLine text="The person behind the pixels." />
        </h2>

        <div className="mt-4 overflow-hidden">
          <motion.p
            className="max-w-md text-sm sm:text-base leading-relaxed text-neutral-600 font-medium"
            initial={{ y: '30%', opacity: 0 }}
            whileInView={{ y: '0%', opacity: 1 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7, ease: EASE }}
          >
            Design is my work, but curiosity doesn't stop at the screen. I'm interested in the
            things people build, the places they gather, the ideas they obsess over, and the
            details most people walk past.
          </motion.p>
        </div>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 sm:gap-8 mt-12 sm:mt-16">
        {PERSONAL_INTERESTS.map((interest, i) => (
          <motion.div
            key={interest.label}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6, ease: EASE, delay: i * 0.06 }}
            className="flex flex-col gap-3"
          >
            <GrowRevealCard aspect="aspect-[3/4]" delay={i * 0.06}>
              <Image
                src={interest.image}
                alt={interest.label}
                fill
                loading="lazy"
                sizes="(max-width: 640px) 50vw, 25vw"
                className="object-cover"
              />
            </GrowRevealCard>
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-neutral-400">
                {interest.label}
              </span>
              <p className="mt-1 text-sm leading-relaxed text-neutral-600">{interest.caption}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

function JourneySection() {
  const pinRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [scrollDistance, setScrollDistance] = useState(0);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    const sync = () => setScrollDistance(Math.max(0, track.scrollWidth - window.innerWidth));

    const ro = new ResizeObserver(sync);
    ro.observe(track);
    window.addEventListener('resize', sync);
    sync();

    return () => {
      ro.disconnect();
      window.removeEventListener('resize', sync);
    };
  }, []);

  const { scrollYProgress } = useScroll({
    target: pinRef,
    offset: ['start start', 'end end'],
  });

  const trackX = useTransform(scrollYProgress, [0, 1], [0, -scrollDistance]);

  return (
    <section id="journey" className="relative bg-black text-white">
      <div ref={pinRef} className="hidden lg:block relative" style={{ height: `calc(100vh + ${scrollDistance}px)` }}>
        <div className="sticky top-0 h-screen w-full overflow-hidden flex flex-col">
          <div className="px-5 xl:px-16 pt-16 sm:pt-20">
            <SectionEyebrow text="The journey" dark />
            <h2 className="font-display font-medium text-5xl sm:text-6xl lg:text-7xl uppercase leading-[0.95]">
              <RevealLine text="A decade, roughly." />
            </h2>
          </div>

          <div className="px-5 xl:px-16 mt-8">
            <div className="h-[2px] w-full bg-white/15 relative overflow-hidden rounded-full">
              <motion.div
                className="absolute inset-y-0 left-0 w-full bg-[#A5CD04] origin-left"
                style={{ scaleX: scrollYProgress }}
              />
            </div>
          </div>

          <div className="flex-1 flex items-center overflow-hidden mt-6 sm:mt-10">
            <motion.div
              ref={trackRef}
              style={{ x: trackX }}
              className="flex items-stretch gap-6 xl:gap-8 pl-5 xl:pl-16 pr-[38vw] will-change-transform"
            >
              {JOURNEY.map((milestone) => (
                <div
                  key={milestone.year}
                  style={{ backgroundColor: milestone.accent, color: '#111111' }}
                  className="w-[340px] xl:w-[400px] shrink-0 rounded-md p-8 flex flex-col justify-between gap-8"
                >
                  <span className="font-display font-medium text-6xl">{milestone.year}</span>
                  <div className="flex flex-col gap-2">
                    <h3 className="font-display font-medium text-2xl uppercase">{milestone.role}</h3>
                    <p className="text-sm font-bold uppercase tracking-widest opacity-60">{milestone.org}</p>
                    <p className="mt-2 text-sm leading-relaxed opacity-80">{milestone.blurb}</p>
                  </div>
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </div>

      {/* Mobile/tablet: plain vertical stack — scroll-jacking a pinned track
          doesn't translate to touch scrolling. */}
      <div className="lg:hidden px-5 xl:px-16 pt-16 pb-20 flex flex-col gap-8">
        <SectionEyebrow text="The journey" dark />
        <h2 className="font-display font-medium text-5xl sm:text-6xl lg:text-7xl uppercase leading-[0.95]">
          <RevealLine text="A decade, roughly." />
        </h2>
        <div className="flex flex-col gap-5 mt-4">
          {JOURNEY.map((milestone) => (
            <div
              key={milestone.year}
              style={{ backgroundColor: milestone.accent, color: '#111111' }}
              className="rounded-md p-6 flex flex-col gap-3"
            >
              <span className="font-display font-medium text-4xl">{milestone.year}</span>
              <h3 className="font-display font-medium text-xl uppercase">{milestone.role}</h3>
              <p className="text-xs font-bold uppercase tracking-widest opacity-60">{milestone.org}</p>
              <p className="text-sm leading-relaxed opacity-80">{milestone.blurb}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function PrinciplesSection() {
  return (
    <section id="principles" className="px-5 xl:px-16 py-20 sm:py-28">
      <SectionEyebrow text="How I work" />
      <h2 className="font-display font-medium text-5xl sm:text-6xl lg:text-7xl uppercase leading-[0.95] text-black mb-12 sm:mb-16">
        <RevealLine text="Three rules I don't break." />
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-8">
        {PRINCIPLES.map((principle, i) => {
          const Icon = principle.icon;
          const rotate = i % 2 === 0 ? -3 : 3;
          return (
            <Magnetic key={principle.title}>
              <motion.div
                initial={{ opacity: 0, y: 30, rotate: rotate * 2 }}
                whileInView={{ opacity: 1, y: 0, rotate }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.7, ease: EASE, delay: i * 0.1 }}
                whileHover={{ rotate: 0, scale: 1.03 }}
                className="flex flex-col gap-5 p-8 rounded-md border border-black/10 bg-white h-full"
              >
                <span
                  className="w-14 h-14 rounded-full flex items-center justify-center"
                  style={{ backgroundColor: principle.accent }}
                >
                  <Icon className="w-6 h-6 text-black" strokeWidth={1.75} />
                </span>
                <h3 className="font-display font-medium text-2xl uppercase text-black leading-snug">{principle.title}</h3>
                <p className="text-sm text-neutral-600 font-medium leading-relaxed">{principle.description}</p>
              </motion.div>
            </Magnetic>
          );
        })}
      </div>
    </section>
  );
}

// Fallbacks — shown only until Abdul adds real events/mentorship content in
// the Studio (aboutPage / speakingEvent documents). Photos are Unsplash
// conference/talk shots, distinct from the ones used elsewhere on this page.
export const FALLBACK_SPEAKING_EVENTS: SpeakingEvent[] = [
  {
    id: 'fallback-1',
    name: 'UX Nigeria Conference',
    topic: 'Designing for the next billion users',
    location: 'Lagos, Nigeria',
    date: '2024-09-14',
    role: 'Speaker',
    description: 'A look at product design for low-bandwidth, high-context users — and why that constraint makes better products for everyone.',
    // Full gallery/recording sample — the other fallback events keep a
    // single photo, but this one demonstrates the recap modal's layout
    // with a proper set of images and a recording link.
    photos: [
      'https://images.unsplash.com/photo-1511578314322-379afb476865?q=80&w=2069&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
      'https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=1400&q=80',
      'https://images.unsplash.com/photo-1515187029135-18ee286d815b?auto=format&fit=crop&w=1400&q=80',
      'https://images.unsplash.com/photo-1475721027785-f74eccf877e2?auto=format&fit=crop&w=1400&q=80',
    ],
    videoLinks: ['https://www.youtube.com/watch?v=example-recording'],
  },
  {
    id: 'fallback-2',
    name: 'Design Systems Meetup',
    topic: 'Scaling design systems without slowing teams down',
    location: 'London, UK',
    date: '2025-03-02',
    role: 'Panellist',
    description: 'A panel on where design systems help, where they get in the way, and how to tell the difference early.',
    photos: ['https://plus.unsplash.com/premium_photo-1705267936133-2235344e0d8d?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTd8fHNwZWFraW5nJTIwZXZlbnRzfGVufDB8fDB8fHww'],
  },
  {
    id: 'fallback-3',
    name: 'Product Talks Workshop',
    topic: 'From brand to product: a practical workshop',
    location: 'Lagos, Nigeria',
    date: '2025-06-20',
    role: 'Workshop Facilitator',
    description: 'A hands-on session for brand designers making the same move into product that shaped my own career.',
    photos: ['https://plus.unsplash.com/premium_photo-1679547202440-356042e564a3?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Njl8fHNwZWFraW5nJTIwZXZlbnRzfGVufDB8fDB8fHww'],
  },
  {
    id: 'fallback-4',
    name: 'Creative Mornings Lagos',
    topic: 'What brand designers get right that product designers miss',
    location: 'Lagos, Nigeria',
    date: '2025-11-08',
    role: 'Guest Speaker',
    description: 'A short talk to a room of designers and founders on borrowing brand instincts for product work.',
    photos: ['https://images.unsplash.com/photo-1591115765373-5207764f72e7?auto=format&fit=crop&w=900&q=80'],
  },
];

// Placeholders — swap for real numbers in the Studio's "Stats" field.
const FALLBACK_MENTORSHIP_STATS: MentorshipStat[] = [
  { value: '50+', label: 'Designers mentored' },
  { value: '4+', label: 'Years mentoring' },
  { value: '100%', label: '1:1, no cohorts' },
];

// Placeholders — swap for real numbers once the debut cohort has real
// progress to report. Kept deliberately round/generic, same convention as
// FALLBACK_MENTORSHIP_STATS above.
const FALLBACK_BOOTCAMP_STATS: BootcampStat[] = [
  {
    value: '1st',
    label: 'Cohort',
    description: 'Our debut bootcamp cohort is officially underway.',
    photo: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=900&q=80',
  },
  {
    value: '20+',
    label: 'Applicants',
    description: 'Designers from across the region applied for a spot.',
    photo: 'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=900&q=80',
  },
  {
    value: '6',
    label: 'Weeks',
    description: 'A hands-on, project-based curriculum from portfolio to product thinking.',
    photo: 'https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&w=900&q=80',
  },
  {
    value: '100%',
    label: 'Hands-on',
    description: 'Every week ships real project work, not just theory.',
    photo: 'https://images.unsplash.com/photo-1600880292203-757bb62b4baf?auto=format&fit=crop&w=900&q=80',
  },
];

// Placeholders — swap for real mentee testimonials in the Studio. Kept
// deliberately generic (first name only, no specific verifiable claims).
const FALLBACK_MENTORSHIP_TESTIMONIALS: MentorshipTestimonial[] = [
  {
    quote: "Abdul helped me see my portfolio the way a hiring manager would — not just prettier, clearer.",
    name: 'Tomi',
    role: 'Product Designer',
    photo: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=300&q=80',
    areas: ['Portfolio Review', 'Career Guidance'],
  },
  {
    quote: "The feedback was never just ‘this looks nice’ — it always tied back to the user and the problem.",
    name: 'Zainab',
    role: 'UX Designer',
    photo: 'https://images.unsplash.com/photo-1519345182560-3f2917c472ef?auto=format&fit=crop&w=300&q=80',
    areas: ['Design Critique & Feedback', 'Product & UX Guidance'],
  },
  {
    quote: 'I came in unsure what kind of designer I wanted to be. I left with an actual direction.',
    name: 'David',
    role: 'Junior Designer',
    photo: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=300&q=80',
    areas: ['Career Guidance'],
  },
  {
    quote: 'Practical, honest, and generous with his time — exactly what I needed at that stage.',
    name: 'Amaka',
    role: 'Product Designer',
    photo: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=300&q=80',
    areas: ['Portfolio Review', 'Design Critique & Feedback', 'Product & UX Guidance'],
  },
];

// Maps a mentee testimonial into the shared CommunityCard's photo-carousel
// shape — caption is the mentee (name + role), detail is their quote.
function mentorshipTestimonialToItem(t: MentorshipTestimonial): CommunityItem {
  return {
    image: t.photo,
    caption: t.role ? `${t.name} — ${t.role}` : t.name,
    detail: t.quote,
  };
}

export const SPEAKING_ACCENT = '#A5CD04';

// Month + year only — matches the reference layout's "October 2025" style
// date line, kept short enough to sit on one row with the location.
export const formatEventDate = (date?: string) =>
  date ? new Date(date).toLocaleDateString('en-US', { month: 'long', year: 'numeric' }) : undefined;

// Maps a speaking event into the shared CommunityCard's photo-carousel
// shape — caption is the event (name + topic), detail is date + location.
function speakingEventToItem(event: SpeakingEvent): CommunityItem {
  const dateLabel = formatEventDate(event.date);
  const detailParts = [dateLabel, event.location].filter(Boolean);
  return {
    image: event.photos?.[0],
    caption: event.topic ? `${event.name} — ${event.topic}` : event.name,
    detail: detailParts.length ? detailParts.join(' · ') : undefined,
  };
}

// Simple structure, deliberately not the multi-step ContactModal pattern:
// a big hero image, title/meta/description, the rest of the photo set,
// any video clips, then a link to the recording — a recap, not a form.
// Takes over the whole viewport (higher z-index than Navbar's fixed z-40,
// plus a body scroll-lock) rather than floating as a centered panel like
// ShowreelModal/ContactModal — the fullscreen takeover is what puts the
// navbar out of view instead of leaving it visible around the edges.
function EventRecapModal({
  event,
  isOpen,
  onClose,
}: {
  event: SpeakingEvent;
  isOpen: boolean;
  onClose: () => void;
}) {
  useEffect(() => {
    if (!isOpen) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKeyDown);

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const [heroImage, ...restImages] = event.photos ?? [];
  const recordingLink = event.videoLinks?.[0] || event.eventLink;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.3 }}
        className="fixed inset-0 z-[60] bg-neutral-950 text-white overflow-y-auto"
      >
        <button
          onClick={onClose}
          aria-label="Close event recap"
          className="fixed top-5 right-5 sm:top-8 sm:right-8 z-10 p-2.5 rounded-full bg-black/50 backdrop-blur-sm text-white hover:bg-white hover:text-black transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Large, captivating hero — the recap opens on the same photo
            the card teased, just given the full width of the screen. */}
        {heroImage && (
          <div className="relative w-full h-[50vh] sm:h-[65vh] bg-neutral-900">
            <Image src={heroImage} alt={event.name} fill sizes="100vw" className="object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent" />
            {event.role && (
              <span
                className="absolute bottom-6 left-6 sm:left-8 px-3 py-1.5 rounded-full text-black text-[11px] font-bold uppercase tracking-widest"
                style={{ backgroundColor: SPEAKING_ACCENT }}
              >
                {event.role}
              </span>
            )}
          </div>
        )}

        <div className="max-w-4xl mx-auto p-6 sm:p-10 lg:py-14 flex flex-col gap-6">
          <div className="flex flex-col gap-2">
            <h3 className="font-display font-medium uppercase text-4xl sm:text-6xl leading-[0.95]">
              {event.name}
            </h3>
            <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-sm font-medium text-white/60">
              {formatEventDate(event.date) && <span>{formatEventDate(event.date)}</span>}
              {formatEventDate(event.date) && event.location && <span aria-hidden="true">·</span>}
              {event.location && (
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5" />
                  {event.location}
                </span>
              )}
            </div>
          </div>

          {(event.description || event.topic) && (
            <p className="text-base sm:text-lg leading-relaxed text-white/80 max-w-2xl">
              {event.description || event.topic}
            </p>
          )}

          {restImages.length > 0 && (
            <div className="grid grid-cols-2 gap-3 sm:gap-4">
              {restImages.map((src, i) => (
                <div key={src} className="relative aspect-[4/3] rounded-sm overflow-hidden bg-neutral-900">
                  <Image
                    src={src}
                    alt={`${event.name} photo ${i + 2}`}
                    fill
                    loading="lazy"
                    sizes="50vw"
                    className="object-cover"
                  />
                </div>
              ))}
            </div>
          )}

          {event.videoClips && event.videoClips.length > 0 && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
              {event.videoClips.map((src) => (
                <video key={src} src={src} controls className="w-full aspect-video rounded-sm bg-black" />
              ))}
            </div>
          )}

          {recordingLink && (
            <CtaButton
              label="Watch the recording"
              href={recordingLink}
              size="md"
              variant="light"
              className="w-fit mt-2"
            />
          )}
        </div>
      </motion.div>
    </AnimatePresence>
  );
}

export function SpeakingEventCard({
  event,
  delay,
  variant = 'carousel',
  isRecapOpen,
  onOpenRecap,
  onCloseRecap,
}: {
  event: SpeakingEvent;
  delay: number;
  /** 'carousel' (default) sizes the card for the horizontal-scroll row on
   *  the About page; 'grid' drops the fixed width so it can stretch to fill
   *  a CSS grid cell on the full events listing instead. */
  variant?: 'carousel' | 'grid';
  /** Recap-modal state lives with the caller, not the card, so a page
   *  rendering many of these can know when any one of them is open (e.g.
   *  to hide the navbar behind the fullscreen recap). */
  isRecapOpen: boolean;
  onOpenRecap: () => void;
  onCloseRecap: () => void;
}) {
  return (
    <>
    {/* Unlike Works/Journal — where the reveal belongs to a single image —
        this card is one self-contained object (border, blurred backdrop,
        title, copy), so the entrance animation is on the whole card, not
        just the photo inside it. rounded-md matches the border radius the
        rest of the site's bordered cards use (PrinciplesSection), rather
        than a bespoke, rounder value. Clicking anywhere on the card opens
        the recap modal — the "VIEW RECAP" cursor bubble (data-cursor/-text
        below) is the only CTA affordance, there's no inline label on the
        card face itself. */}
    <motion.div
      role="button"
      tabIndex={0}
      onClick={onOpenRecap}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onOpenRecap();
        }
      }}
      data-cursor="view"
      data-cursor-text="VIEW RECAP"
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.6, ease: EASE, delay }}
      // Fixed height (doesn't grow/shrink with the description reveal below)
      // — the photo and the description share this same budget via
      // flex-grow instead, so revealing the description on hover shrinks the
      // photo rather than pushing the card taller.
      className={`group relative isolate flex flex-col gap-5 overflow-hidden rounded-md border border-white/10 h-[440px] sm:h-[480px] lg:h-[700px] cursor-pointer ${
        variant === 'carousel' ? 'shrink-0 w-[82vw] sm:w-[380px] lg:w-[420px] snap-start' : 'w-full'
      }`}
    >
      {/* The card's own photo again, blown up and blurred, fills the card
          as its background — the in-focus crop below is the same image, not
          a second photo — so the card reads as one object instead of a
          plain panel with an image dropped in. scale-125 keeps the blur's
          soft edges pushed past the card bounds instead of feathering
          visibly against them. */}
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-neutral-900">
        {event.photos?.[0] && (
          <Image
            src={event.photos[0]}
            alt=""
            fill
            loading="lazy"
            sizes="(max-width: 1024px) 82vw, 420px"
            className="object-cover scale-125 blur-xl opacity-80"
          />
        )}
        <div className="absolute inset-0 bg-black/30" />
      </div>

     

      {/* rounded-sm matches the radius GrowRevealCard uses elsewhere on the
          site — kept here even without that component, since this image
          rides along with the card's own animation rather than revealing
          on its own. flex-1 (rather than a fixed aspect ratio) is what lets
          it absorb whatever height the description block below claims on
          hover, within the card's own fixed height — object-cover just
          re-crops to the new box instead of distorting. */}
      <div className="relative w-full min-h-0 flex-1 rounded-sm overflow-hidden bg-neutral-900 ring-1 ring-white/10">
        {event.photos?.[0] ? (
          <Image
            src={event.photos[0]}
            alt={event.name}
            fill
            loading="lazy"
            sizes="(max-width: 1024px) 82vw, 420px"
            className="object-cover transition-transform duration-500 ease-[cubic-bezier(0.76,0,0.24,1)] group-hover:scale-105"
          />
        ) : (
          <div aria-hidden="true" className="absolute inset-0 bg-neutral-800" />
        )}
        {event.role && (
          <span
            className="absolute top-3 left-3 px-3 py-1.5 rounded-full text-black text-[11px] font-bold uppercase tracking-widest"
            style={{ backgroundColor: SPEAKING_ACCENT }}
          >
            {event.role}
          </span>
        )}
      </div>
      <div className="shrink-0 flex flex-col gap-2 px-6 sm:px-8 ">
        {/* Paragraph (body) font, not font-display — reads as a name/label
            rather than a headline, echoing the old row layout's choice. */}
        <h3 className="font-semibold text-md sm:text-lg uppercase leading-[0.95] tracking-tight text-white/80">
          {event.name}
        </h3>
        <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs sm:text-sm font-medium capitalize tracking-tight text-white/80">
          {formatEventDate(event.date) && <span>{formatEventDate(event.date)}</span>}
          {formatEventDate(event.date) && event.location && <span aria-hidden="true">·</span>}
          {event.location && (
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5" />
              {event.location}
            </span>
          )}
        </div>
      </div>
      {/* Claims exactly its own text's height — 0fr → 1fr tracks the real
          content height every frame (unlike animating to a guessed
          max-height, which stalls once the text is fully visible but the
          transition keeps running past it), so the reveal reads as one
          continuous motion. The photo above is flex-1, so it only gives up
          exactly what this row grows into. Same duration/easing as the
          photo's hover scale above so both move as one gesture. group-hover
          AND group-focus-within — the whole card is the focusable/hoverable
          group now, not just a child link. */}
      <div className="px-6 sm:px-8 pb-6 sm:pb-8 shrink-0 grid grid-rows-[0fr] group-hover:grid-rows-[1fr] group-focus-within:grid-rows-[1fr] transition-[grid-template-rows] duration-500 ease-[cubic-bezier(0.76,0,0.24,1)]">
        <p className="min-h-0 overflow-hidden text-sm text-white/90 leading-relaxed line-clamp-4 opacity-0 group-hover:opacity-100 group-focus-within:opacity-100 transition-opacity duration-300 delay-150">
          {event.description || event.topic}
        </p>
      </div>
    </motion.div>

    <EventRecapModal event={event} isOpen={isRecapOpen} onClose={onCloseRecap} />
    </>
  );
}

const MENTORSHIP_STAT_DURATION = 3200; // ms — snappier than the testimonial carousel since each stat is just a number + label

// Cycles one stat at a time with the same crossfade the testimonial quote
// uses (opacity + a short vertical drift, AnimatePresence mode="wait") —
// large bold value, small uppercase label underneath.
function MentorshipStats({ stats }: { stats: MentorshipStat[] }) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (stats.length <= 1) return;
    const id = setInterval(() => setIndex((i) => (i + 1) % stats.length), MENTORSHIP_STAT_DURATION);
    return () => clearInterval(id);
  }, [stats.length]);

  const stat = stats[index];
  if (!stat) return null;

  return (
    <div className="overflow-hidden">
      <AnimatePresence mode="wait">
        <motion.div
          key={index}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.4, ease: EASE }}
          className="flex flex-col gap-1"
        >
          <span className="font-bold text-6xl sm:text-7xl lg:text-8xl text-neutral-900 leading-none tracking-tight">{stat.value}</span>
          <span className="text-xs font-bold uppercase tracking-widest text-neutral-500">{stat.label}</span>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

// Maps a bootcamp stat into the shared CommunityCard's photo-carousel shape
// — caption is the stat's value (shown large when there's no photo, since
// the number is the whole point), detail is its label + description.
function bootcampStatToItem(stat: BootcampStat): CommunityItem {
  return {
    image: stat.photo,
    caption: stat.value,
    detail: stat.description ? `${stat.label} — ${stat.description}` : stat.label,
  };
}

// The three "community effort" sections — Speaking, Bootcamp, Mentorship —
// pinned together as one scroll-driven stack (CommunityStack): each is a
// full-bleed card whose left side (below) is this static intro copy, and
// whose right side is its own item photo carousel. The stack itself owns
// the sticky/peel behavior between sections; nothing here scroll-jacks on
// its own.
function CommunitySection({
  aboutPage,
  speakingEvents,
  onOpenMentorship,
}: {
  aboutPage: AboutPageContent | null;
  speakingEvents: SpeakingEvent[];
  onOpenMentorship: () => void;
}) {
  const mentorship = aboutPage?.mentorship;
  const bootcamp = aboutPage?.bootcamp;

  const testimonials = mentorship?.testimonials?.length ? mentorship.testimonials : FALLBACK_MENTORSHIP_TESTIMONIALS;
  const stats = bootcamp?.stats?.length ? bootcamp.stats : FALLBACK_BOOTCAMP_STATS;
  const stories = mentorship?.featuredStories ?? [];
  const mentorshipShowCta = Boolean(mentorship?.ctaVisible && mentorship?.ctaLabel);
  const bootcampShowCta = Boolean(bootcamp?.ctaVisible && bootcamp?.ctaLabel);

  return (
    <section id="community" className="relative">
      <CommunityStack
        sections={[
          {
            items: speakingEvents.map(speakingEventToItem),
            title: (
              <div className="flex flex-col gap-4">
                <SectionEyebrow text="Beyond the Work" dark />
                <h2 className="font-display font-medium text-5xl sm:text-6xl lg:text-7xl uppercase leading-[0.95]">
                  <RevealLine text={aboutPage?.speakingSection?.eyebrowLabel || 'Speak'} />
                </h2>
              </div>
            ),
            details: (
              <div className="flex flex-col gap-6">
                <p className="text-xl sm:text-2xl leading-snug opacity-80 max-w-md">
                  {aboutPage?.speakingSection?.heading || "Sharing what I've learned along the way."}
                </p>
                <div className="overflow-hidden">
                  <motion.p
                    className="max-w-lg text-base sm:text-lg leading-relaxed opacity-70 font-medium"
                    initial={{ y: '30%', opacity: 0 }}
                    whileInView={{ y: '0%', opacity: 1 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{ duration: 0.7, ease: EASE }}
                  >
                    Talks, panels, workshops, and conversations about product design, visual thinking, and
                    the realities of building digital products.
                  </motion.p>
                </div>
                <CtaButton
                  label="See where I've spoken"
                  href="/about/events"
                  size="lg"
                  variant="light"
                  dataCursor="view"
                  dataCursorText="VIEW ALL"
                  className="w-fit mt-4"
                />
              </div>
            ),
          },
          {
            items: testimonials.map(mentorshipTestimonialToItem),
            title: (
              <div className="flex flex-col gap-4">
                <SectionEyebrow text="Beyond the Work" dark />
                <h2 className="font-display font-medium text-5xl sm:text-6xl lg:text-7xl uppercase leading-[0.95]">
                  <RevealLine text={mentorship?.eyebrowLabel || 'Mentor'} />
                </h2>
              </div>
            ),
            details: (
              <div className="flex flex-col gap-6">
                <p className="text-xl sm:text-2xl leading-snug opacity-80 max-w-md">
                  {mentorship?.heading || 'Helping designers find their next step.'}
                </p>
                <div className="overflow-hidden">
                  <motion.p
                    className="max-w-lg text-base sm:text-lg leading-relaxed opacity-70 font-medium"
                    initial={{ y: '30%', opacity: 0 }}
                    whileInView={{ y: '0%', opacity: 1 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{ duration: 0.7, ease: EASE }}
                  >
                    {mentorship?.description ||
                      "I work with emerging designers on the things that don't always fit into a tutorial — finding their voice, strengthening their thinking, making sense of their portfolio, and navigating the industry with more confidence."}
                  </motion.p>
                </div>
                {mentorshipShowCta ? (
                  <CtaButton
                    label={mentorship?.ctaLabel || ''}
                    href={mentorship?.ctaLink}
                    size="lg"
                    variant="light"
                    dataCursor="hover"
                    dataCursorText="CONNECT"
                    className="w-fit mt-4"
                  />
                ) : (
                  <CtaButton
                    label="Work with me"
                    onClick={onOpenMentorship}
                    size="lg"
                    variant="light"
                    dataCursor="hover"
                    dataCursorText="APPLY"
                    className="w-fit mt-4"
                  />
                )}
              </div>
            ),
          },
          {
            items: stats.map(bootcampStatToItem),
            title: (
              <div className="flex flex-col gap-4">
                <SectionEyebrow text="Beyond the Work" dark />
                <h2 className="font-display font-medium text-5xl sm:text-6xl lg:text-7xl uppercase leading-[0.95]">
                  <RevealLine text={bootcamp?.eyebrowLabel || 'Build'} />
                </h2>
              </div>
            ),
            details: (
              <div className="flex flex-col gap-6">
                <p className="text-xl sm:text-2xl leading-snug opacity-80 max-w-md">
                  {bootcamp?.heading || 'Creating spaces for designers to learn by doing.'}
                </p>
                <div className="overflow-hidden">
                  <motion.p
                    className="max-w-lg text-base sm:text-lg leading-relaxed opacity-70 font-medium"
                    initial={{ y: '30%', opacity: 0 }}
                    whileInView={{ y: '0%', opacity: 1 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{ duration: 0.7, ease: EASE }}
                  >
                    {bootcamp?.description ||
                      'Through the AODZN community and bootcamp, I create practical opportunities for designers to sharpen their craft, work on real problems, and leave with something they can actually put into the world.'}
                  </motion.p>
                </div>
                {bootcampShowCta ? (
                  <CtaButton
                    label={bootcamp?.ctaLabel || ''}
                    href={bootcamp?.ctaLink}
                    size="lg"
                    variant="light"
                    dataCursor="hover"
                    dataCursorText="APPLY"
                    className="w-fit mt-4"
                  />
                ) : (
                  <CtaButton
                    label="Learn more"
                    href="https://bootcamp.aodzn.com"
                    target="_blank"
                    size="lg"
                    variant="light"
                    dataCursor="view"
                    dataCursorText="VIEW"
                    className="w-fit mt-4"
                  />
                )}
              </div>
            ),
          },
        ]}
      />

      {/* Featured mentee stories are only ever CMS-sourced — no placeholder
          people or outcome claims are invented here. Rendered after the
          pinned stack, in normal scroll flow. */}
      {stories.length > 0 && (
        <div className="px-5 xl:px-16 py-16 sm:py-20 flex flex-col gap-6">
          <span className="text-xs font-bold uppercase tracking-widest text-neutral-400">Featured stories</span>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {stories.map((s, i) => (
              <motion.div
                key={`${s.name}-${i}`}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.6, ease: EASE, delay: i * 0.06 }}
                className="flex flex-col gap-4"
              >
                {s.photo && (
                  <GrowRevealCard aspect="aspect-[4/3]" delay={0}>
                    <Image src={s.photo} alt={s.name} fill loading="lazy" sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw" className="object-cover" />
                  </GrowRevealCard>
                )}
                <div className="flex flex-col gap-1">
                  <span className="font-display font-medium text-lg uppercase text-black">{s.name}</span>
                  {s.outcome && <span className="text-sm text-neutral-500 leading-relaxed">{s.outcome}</span>}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      )}
    </section>
  );
}

interface AboutViewProps {
  siteSettings: SiteSettings;
  footerCta: HomePageContent['footerCta'];
  contactModalContent: HomePageContent['contactModal'];
  aboutPage: AboutPageContent | null;
  speakingEvents: SpeakingEvent[];
}

export default function AboutView({
  siteSettings,
  footerCta,
  contactModalContent,
  aboutPage,
  speakingEvents,
}: AboutViewProps) {
  const [contactOpen, setContactOpen] = useState(false);
  const [mentorshipOpen, setMentorshipOpen] = useState(false);
  const speakingEventsToShow = speakingEvents.length ? speakingEvents : FALLBACK_SPEAKING_EVENTS;

  // Mirrors the page's own section headings rather than the homepage's
  // #home/#work/#journal — the sections this page actually has. Community
  // covers Speaking/Mentorship/Bootcamp as one landmark since those three
  // live inside a single pinned/scroll-jacked CommunityStack (see
  // CommunityCarousel.tsx) rather than as separately scrollable sections.
  // Principles doesn't get its own entry — like Hero/Gallery, it's a short
  // beat rather than a landmark worth a dedicated nav pill.
  const aboutNavItems = [
    { label: 'Story', href: '#story' },
    { label: 'Journey', href: '#journey' },
    { label: 'Services', href: '#services' },
    { label: 'Community', href: '#community' },
  ];

  // No overflow-x-hidden on the root div below: it's already on <body>
  // (which the browser propagates to the real viewport, so it doesn't
  // affect sticky) — a plain nested div with overflow set breaks
  // position:sticky for every descendant (the services accordion below
  // relies on it). Sections that need their own horizontal clipping
  // (IntroGallery) already clip locally.
  return (
    <div className="relative min-h-screen bg-[#FFFFFF] text-[#111111] antialiased selection:bg-black selection:text-white">
      <CustomCursor />

      <Navbar
        siteSettings={siteSettings}
        navItems={aboutNavItems}
        onOpenContact={() => setContactOpen(true)}
        onOpenShowreel={() => {}}
      />

      <main className="relative z-10">
        <div className="px-5 xl:px-16 pt-28 mb-8">
          <nav aria-label="Breadcrumb" className="text-xs uppercase tracking-widest text-neutral-500">
            <Link href="/" className="hover:text-black transition-colors">Home</Link>
            <span className="mx-2">/</span>
            <span className="text-black">About</span>
          </nav>
        </div>

        <AboutHero content={aboutPage?.hero} />
        <IntroGallery images={aboutPage?.gallery?.images} />

        {/* Marquee hidden for now. */}
        <StorySection paragraph={aboutPage?.story?.paragraph} tags={aboutPage?.story?.tags} />
        <ServicesSection content={aboutPage?.services} />
        <CommunitySection aboutPage={aboutPage} speakingEvents={speakingEventsToShow} onOpenMentorship={() => setMentorshipOpen(true)} />
        {/* <BeyondScreenSection /> */}

      </main>

      <Footer siteSettings={siteSettings} footerCta={footerCta} onOpenContact={() => setContactOpen(true)} />

      <ContactModal
        isOpen={contactOpen}
        onClose={() => setContactOpen(false)}
        content={contactModalContent}
        projectContactEmail={siteSettings.projectContactEmail}
      />

      <MentorshipModal isOpen={mentorshipOpen} onClose={() => setMentorshipOpen(false)} content={aboutPage?.mentorshipModal} />
    </div>
  );
}
