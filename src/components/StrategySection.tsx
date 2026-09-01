'use client';

import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import Tag from './Tag';
import { HomePageContent } from '../types';

const WORD_EASE = [0.76, 0, 0.24, 1] as const;
const ENTER_DURATION = 0.7;
const EXIT_DURATION = 0.25;

interface Step {
  questionStart: string;
  word: string;
  tag: string;
  description: string;
  accent: string;
  bgAccent: string;
}

// Shown only until Sanity's `homePage.strategySection` has steps — keeps the
// section intact for anyone viewing before the CMS content is filled in.
// `word` is only the tail of each question — the sticky panel supplies the
// interrogative (WHO/WHY/WHAT) that starts it, so the two columns read as
// one sentence together: "WHO" + "AM I DESIGNING FOR?".
const FALLBACK_STEPS: Step[] = [
  {
    questionStart: 'WHO',
    word: 'AM I DESIGNING FOR?',
    tag: 'DISCOVERY',
    description: 'I explore the people, needs, behaviours, goals, and context behind the problem, building a deeper understanding of who I\'m designing for and what their experience actually looks like.',
    accent: '#f59e0b',
    bgAccent: '#f2fafc',
  },
  {
    questionStart: 'WHY',
    word: 'DOES THIS MATTER?',
    tag: 'CLARITY',
    description: 'I connect what I\'ve learned to the problem at hand, uncovering the needs and opportunities that matter most and making sure I\'m solving something meaningful, relevant, and worth pursuing.',
    accent: '#A5CD04',
    bgAccent: '#e6f6fa',
  },
  {
    questionStart: 'WHAT',
    word: 'COULD THIS BECOME?',
    tag: 'DIRECTION',
    description: 'I turn my understanding into a clear and purposeful direction, bringing together the insights, possibilities, and constraints to shape a product experience that has somewhere meaningful to go.',
    accent: '#10b981',
    bgAccent: '#f2fafc',
  },
];

function StepDoodle({ accent, variant }: { accent: string; variant: number }) {
  return (
    <svg className="w-24 h-24 sm:w-28 sm:h-28" viewBox="0 0 120 120" fill="none">
      {variant === 0 && (
        <>
          <path
            d="M 16 90 Q 40 30, 70 55 T 104 24"
            stroke="#111111"
            strokeWidth="3"
            strokeLinecap="round"
            fill="none"
          />
          <circle cx="16" cy="90" r="7" fill={accent} className="animate-pulse" />
          <circle cx="104" cy="24" r="6" fill={accent} />
          <path d="M 88 12 L 100 24 M 100 12 L 88 24" stroke="#111111" strokeWidth="2.5" strokeLinecap="round" />
        </>
      )}
      {variant === 1 && (
        <>
          <rect x="24" y="24" width="52" height="52" rx="4" stroke="#111111" strokeWidth="3" fill="none" transform="rotate(-6 50 50)" />
          <path d="M 30 30 L 66 66 M 66 30 L 30 66" stroke="#111111" strokeWidth="2" strokeLinecap="round" transform="rotate(-6 50 50)" />
          <circle cx="96" cy="90" r="9" fill={accent} />
          <circle cx="96" cy="90" r="9" stroke="#111111" strokeWidth="2" fill="none" opacity="0.15" />
        </>
      )}
      {variant === 2 && (
        <>
          <circle cx="60" cy="60" r="34" stroke="#111111" strokeWidth="2" strokeDasharray="3 4" fill="none" />
          <path d="M 42 60 L 55 73 L 82 44" stroke={accent} strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        </>
      )}
    </svg>
  );
}

interface StrategySectionProps {
  content?: HomePageContent['strategySection'];
}

export default function StrategySection({ content }: StrategySectionProps) {
  const steps = content?.steps?.length ? content.steps : FALLBACK_STEPS;
  const stickerLabel = content?.stickerLabel || 'MY APPROACH';
  const questionStarts = steps.map((step) => step.questionStart);

  const rowRefs = useRef<(HTMLDivElement | null)[]>([]);
  const [activeIndex, setActiveIndex] = useState(0);

  // Which row is "current" is whichever row's own center is closest to the
  // viewport's center — a "top past the fold" threshold flips too early,
  // while the previous row's content still dominates the screen. This is
  // the only thing that animates in the section: the sticky panel's word.
  useEffect(() => {
    let raf = 0;
    const measure = () => {
      raf = 0;
      const viewportCenter = window.innerHeight / 2;
      let current = 0;
      let bestDist = Infinity;
      rowRefs.current.forEach((el, i) => {
        if (!el) return;
        const rect = el.getBoundingClientRect();
        const dist = Math.abs(rect.top + rect.height / 2 - viewportCenter);
        if (dist < bestDist) {
          bestDist = dist;
          current = i;
        }
      });
      setActiveIndex(current);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(measure);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    measure();
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <section id="approach" className="w-full flex">
      {/* Section label — same height as one row, sticks at the top of the
          section so each row scrolls up and intersects it in turn. */}
      <div className="hidden sm:flex shrink-0 w-72 lg:w-[23rem] min-h-[420px] lg:min-h-[520px] bg-[#0082a8] items-center justify-center sticky top-20 self-start overflow-hidden">
        <div className="relative flex items-center justify-center" style={{ perspective: 600 }}>
          <AnimatePresence>
            <motion.span
              key={activeIndex}
              aria-live="polite"
              initial={{ opacity: 0, y: 40, rotateX: -45 }}
              animate={{ opacity: 1, y: 0, rotateX: 0 }}
              exit={{ opacity: 0, position: 'absolute', transition: { duration: EXIT_DURATION, ease: WORD_EASE } }}
              transition={{ duration: ENTER_DURATION, ease: WORD_EASE }}
              style={{ transformOrigin: '50% 100%' }}
              // text-9xl (128px) in a 288px-wide (w-72) box was tight enough
              // for "WHAT" to risk clipping against overflow-hidden on
              // tablet — text-7xl gives real breathing room from sm up to
              // lg, where the panel widens to 23rem and the font jumps back
              // up to match.
              className="font-display font-medium text-white text-7xl sm:text-[10rem] xl:text-[13rem] uppercase tracking-tight leading-none whitespace-nowrap"
            >
              {questionStarts[activeIndex]}
            </motion.span>
          </AnimatePresence>

          {/* Pill: same shared sticker treatment as Hero's word tags, in the
              same lemon-peel accent as Hero's INTENTIONAL pill. */}
          <Tag
            bgColor="#A5CD04"
            size="lg"
            rotate={-16}
            initialRotate={-26}
            hoverRotate={2}
            delay={0.3}
            className="absolute -top-10 -left-10 w-max"
          >
            {stickerLabel}
          </Tag>
        </div>
      </div>

      <div className="flex-1 flex flex-col">
        {steps.map((step, index) => (
          <div
            key={step.word}
            ref={(el) => { rowRefs.current[index] = el; }}
            style={{ backgroundColor: step.bgAccent }}
            className="flex flex-col sm:flex-row min-h-[420px] lg:min-h-[520px] border-b border-black/10 last:border-b-0 "
          >
            {/* Headline + description */}
            <div className="flex-1 flex flex-col justify-center gap-4 px-6 sm:px-10 py-10 sm:py-16">
              {/* w-max hugs the text so the Tag (absolute right-0) sits right
                  at the word's own edge — but `width: max-content` sizes to
                  the UNWRAPPED text by definition, so on mobile (long text,
                  narrow viewport) it doesn't wrap, it just overflows off
                  the edge of the screen instead. Forcing w-full below sm
                  gives the h3 a real, viewport-constrained box to wrap
                  inside; sm+ still hugs via w-max since desktop doesn't get
                  the extra "WHO "/"WHY "/"WHAT " prefix pushing it that long. */}
              <div className="relative w-full sm:w-max sm:max-w-full" aria-label={step.word}>
                <h3 className="text-6xl sm:text-7xl xl:text-9xl font-display font-medium uppercase text-black leading-[0.95]">
                  {/* The sticky sidebar (sm and up) supplies the interrogative
                      that starts the sentence — on mobile, where that panel
                      is hidden, each row has to spell out its own start or
                      the question reads as a sentence fragment. */}
                  <span className="sm:hidden">{questionStarts[index]} </span>
                  {step.word}
                </h3>
                <Tag
                  bgColor={step.accent}
                  size="sm"
                  rotate={-16}
                  hoverRotate={8}
                  trigger="inView"
                  className="absolute right-0 -bottom-3 tracking-widest cursor-pointer leading-[90%]"
                >
                  {step.tag}
                </Tag>
              </div>
              <p className="text-sm sm:text-base text-neutral-600 font-medium leading-relaxed max-w-3xl">
                {step.description}
              </p>
            </div>

            {/* Doodle */}
            <div className="hidden xl:flex w-max shrink-0 items-center justify-center px-6">
              <StepDoodle accent={step.accent} variant={index % 3} />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}