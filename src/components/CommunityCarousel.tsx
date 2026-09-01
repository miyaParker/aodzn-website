'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { motion, MotionValue, useMotionValue, useScroll, useTransform } from 'motion/react';

// Shared design language for every "community effort" section (Speaking,
// Mentorship, Bootcamp) — one full-bleed card per section, cycling through
// the site's own accent hues (#04a3cc, #A5CD04, #f59e0b) rather than a flat
// black, so the three read as a set while still telling each other apart.
// Each is darkened toward black (same move StrategySection's sticky panel
// makes on #04a3cc → #0082a8) to roughly matching luminance, so the same
// white/50–white/80 text conventions stay legible on all three.
export const COMMUNITY_ACCENTS: { bg: string; text: string }[] = [
  { bg: '#0082a8', text: '#FFFFFF' },
  { bg: '#5c6b00', text: '#FFFFFF' },
  { bg: '#c17d0a', text: '#FFFFFF' },
];

const COMMUNITY_ITEM_DURATION = 5000; // ms

export interface CommunityItem {
  image?: string;
  /** Bold line shown over/in place of the photo — mentee name, event name, or a stat's value. */
  caption: string;
  /** Short supporting line — a testimonial quote, event date/location, or a stat's label + description. */
  detail?: string;
}

interface CommunityCardProps {
  /** 1-based position among the community sections, rendered as a zero-padded watermark (01, 02, ...). */
  index: number;
  accent?: { bg: string; text: string };
  /** Eyebrow + big bold title — spans the full width, top of the card. Doesn't change with the carousel. */
  title: React.ReactNode;
  /** Subheading, description, CTA — the grid's middle column. Doesn't change with the carousel. */
  details: React.ReactNode;
  /** The photo carousel — the grid's right column, cycles independently of title/details. */
  items: CommunityItem[];
}

// One persistent full-bleed card per community section, laid out the way
// the reference deck does: the title spans the full width at the top, then
// a 3-column row underneath — the index number, the engagement's own
// details (whatever the caller passes), and a photo carousel on the right.
// The carousel itself stays static — items swap instantly, no motion on the
// photo — with a stories-style progress rail across its top (one segment
// per item) as the only "this is cycling" cue.
export function CommunityCard({ index, accent, title, details, items }: CommunityCardProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [progress, setProgress] = useState(0);
  const [paused, setPaused] = useState(false);
  const rafRef = useRef<number | null>(null);
  const startRef = useRef<number>(0);

  const count = items.length;
  const goTo = (i: number) => {
    setActiveIndex(((i % count) + count) % count);
    setProgress(0);
  };

  useEffect(() => {
    if (paused || count <= 1) return;

    startRef.current = performance.now();
    const tick = (now: number) => {
      const elapsed = now - startRef.current;
      const pct = Math.min(1, elapsed / COMMUNITY_ITEM_DURATION);
      setProgress(pct);
      if (pct >= 1) {
        setActiveIndex((prev) => (prev + 1) % count);
        startRef.current = now;
      }
      rafRef.current = requestAnimationFrame(tick);
    };
    rafRef.current = requestAnimationFrame(tick);

    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
    // Restarting on activeIndex keeps the clock in sync with manual jumps.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [paused, count, activeIndex]);

  const cardAccent = accent || COMMUNITY_ACCENTS[(index - 1) % COMMUNITY_ACCENTS.length];
  const active = items[activeIndex];

  return (
    <div
      style={{ backgroundColor: cardAccent.bg, color: cardAccent.text }}
      className="relative w-full h-full overflow-hidden flex flex-col"
    >
      <div className="shrink-0 px-5 xl:px-16 pt-12 sm:pt-16">{title}</div>

      <div className="relative z-10 flex-1 min-h-0 grid grid-cols-1 lg:grid-cols-[minmax(200px,auto)_1fr_1.2fr] gap-8 lg:gap-10 px-5 xl:px-16 pt-4 sm:pt-6 pb-10 sm:pb-12">
        <span aria-hidden="true" className="font-display font-bold text-7xl sm:text-8xl lg:text-9xl leading-none opacity-50 lg:self-start">
          {String(index).padStart(2, '0')}
        </span>

        <div className="min-w-0 flex flex-col justify-start gap-6">{details}</div>

        {active && (
          <div
            className="relative shrink-0 w-full max-w-sm mx-0 lg:mx-auto h-80 sm:h-[28rem] lg:h-full lg:max-w-md pb-4 sm:pb-6"
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
          >
            {/* Static — no per-item slide/scale animation, just an instant
                swap. The progress rail above is what communicates "this is
                cycling," not motion on the photo itself. */}
            <div className="relative w-full h-full rounded-md overflow-hidden bg-black/10">
              {active.image ? (
                <Image src={active.image} alt={active.caption} fill loading="lazy" sizes="(max-width: 1024px) 384px, 448px" className="object-cover" />
              ) : (
                <div className="absolute inset-0 flex items-center justify-center bg-black text-center p-6">
                  <span className="font-display font-medium text-5xl sm:text-6xl text-white">{active.caption}</span>
                </div>
              )}

              {count > 1 && (
                <div className="absolute inset-x-0 top-0 z-10 p-3 sm:p-4 flex gap-1.5">
                  {items.map((_, i) => (
                    <span key={i} className="flex-1 h-[3px] rounded-full bg-white/25 overflow-hidden">
                      <span
                        className="block h-full bg-white rounded-full origin-left"
                        style={{
                          transform: `scaleX(${i < activeIndex ? 1 : i === activeIndex ? progress : 0})`,
                          transition: i === activeIndex ? 'none' : 'transform 0.2s ease',
                        }}
                      />
                    </span>
                  ))}
                </div>
              )}

              {active.image && (
                <>
                  <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 p-4 sm:p-5 text-white">
                    <p className="text-sm sm:text-base font-bold uppercase tracking-wide">{active.caption}</p>
                    {active.detail && (
                      <p className="mt-1 text-xs sm:text-sm text-white/80 leading-relaxed line-clamp-3">{active.detail}</p>
                    )}
                  </div>
                </>
              )}
            </div>

            {count > 1 && (
              <>
                <button
                  type="button"
                  aria-label="Previous"
                  onClick={() => goTo(activeIndex - 1)}
                  className="absolute inset-y-0 left-0 w-1/4"
                />
                <button
                  type="button"
                  aria-label="Next"
                  onClick={() => goTo(activeIndex + 1)}
                  className="absolute inset-y-0 right-0 w-1/4"
                />
              </>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

export interface CommunitySectionSpec {
  items: CommunityItem[];
  /** Eyebrow + big bold title — spans the full width, top of the card. */
  title: React.ReactNode;
  /** Subheading, description, CTA — the grid's middle column. */
  details: React.ReactNode;
}

// Pins every community section (Mentorship/Speaking/Bootcamp) in the same
// spot — a tall scroll region (one viewport height per section) with a
// sticky inner frame, same pin/track convention the About page's own
// "Journey" section already uses further down (pinRef sized to the total
// scroll distance, sticky top-0 h-screen inner). Each section's CARD is
// what's stacked and peeled here (not the per-item photo carousel inside
// it, which keeps running independently) — the current section rotates and
// lifts away in the last stretch of its own scroll window, revealing the
// next section's card, which was already sitting in place underneath.
//
// Desktop-only: the peel/rotate/scale transforms are driven off scroll
// progress through a fixed-height pinned track, which assumes the card's
// own content fits one screen. On mobile each card's content (title +
// index + details + photo carousel, stacked in a single column) routinely
// runs taller than the viewport, but the pinned track clips everything to
// `h-screen overflow-hidden` — so the animation just cut content off rather
// than scrolling to it. Below lg, skip the pin/scroll-jack entirely and lay
// the same cards out in normal document flow instead — same look, but
// scrollable and un-clipped.
export function CommunityStack({ sections }: { sections: CommunitySectionSpec[] }) {
  const pinRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: pinRef, offset: ['start start', 'end end'] });
  const total = sections.length;

  return (
    <div id="community-stack">
      <div ref={pinRef} className="relative hidden lg:block" style={{ height: `${total * 100}vh` }}>
        <div className="sticky top-0 h-screen w-full overflow-hidden">
          {sections.map((section, i) => (
            <StackedCommunityCard
              key={i}
              index={i}
              total={total}
              scrollYProgress={scrollYProgress}
              items={section.items}
              title={section.title}
              details={section.details}
            />
          ))}
        </div>
      </div>

      <div className="lg:hidden flex flex-col divide-y divide-black/10">
        {sections.map((section, i) => (
          <div key={i} className="min-h-screen">
            <CommunityCard index={i + 1} items={section.items} title={section.title} details={section.details} />
          </div>
        ))}
      </div>
    </div>
  );
}

function StackedCommunityCard({
  index,
  total,
  scrollYProgress,
  items,
  title,
  details,
}: {
  index: number;
  total: number;
  scrollYProgress: MotionValue<number>;
  items: CommunityItem[];
  title: React.ReactNode;
  details: React.ReactNode;
}) {
  // Cards land on top of each other in order (card 2 lands on card 1, card
  // 3 lands on card 2, ...) — z-index climbs with index. The card that's
  // LANDING stays clean: full screen, no rotation or scale (rotating an
  // edge-to-edge card would show gaps at its corners), just a straight
  // slide up from one viewport-height below into y:0. Rotation and
  // shrinking are reserved for the PRECEDING card(s) it's landing on —
  // while the incoming card slides up, the one underneath simultaneously
  // shrinks and tilts, receding into the background rather than just
  // being clipped away — visible in whatever sliver of screen the
  // incoming card hasn't covered yet, during that same window.
  const windowSize = 1 / total;
  const span = windowSize * 0.4;
  const isLast = index === total - 1;

  const entranceStart = index / total - span / 2;
  const entranceEnd = index / total + span / 2;

  // Alternate tilt direction by card (left, right, left, ...) so the stack
  // doesn't recede the exact same way twice in a row.
  const rotateDirection = index % 2 === 0 ? -1 : 1;

  // No opacity fade — cards stay fully opaque throughout, so this reads as
  // physical cards sliding over each other rather than dissolving in.
  const y = index === 0 ? useMotionValue('0%') : useTransform(scrollYProgress, [entranceStart, entranceEnd], ['100%', '0%']);

  // A card doesn't just shrink once, the first time something lands on it —
  // it keeps shrinking a little further at EVERY later landing too (each
  // boundary compounds another 0.55x), so it's always strictly smaller than
  // whatever's currently on top of it, all the way to the last card.
  // Without that compounding, two receded cards mid-transition can end up
  // close enough in size — and rotated in opposite directions — that a
  // sliver of the older one still pokes out from behind the newer one.
  let scale: MotionValue<number>;
  let rotate: MotionValue<number>;
  if (isLast) {
    scale = useMotionValue(1);
    rotate = useMotionValue(0);
  } else {
    const scaleInputs: number[] = [];
    const scaleOutputs: number[] = [];
    let compounded = 1;
    for (let k = index + 1; k < total; k++) {
      scaleInputs.push(k / total - span / 2, k / total + span / 2);
      scaleOutputs.push(compounded, compounded * 0.55);
      compounded *= 0.55;
    }
    scale = useTransform(scrollYProgress, scaleInputs, scaleOutputs);
    rotate = useTransform(scrollYProgress, [scaleInputs[0], scaleInputs[1]], [0, 8 * rotateDirection]);
  }

  return (
    <motion.div style={{ zIndex: index + 1, y, scale, rotate }} className="absolute inset-0">
      <CommunityCard index={index + 1} items={items} title={title} details={details} />
    </motion.div>
  );
}
