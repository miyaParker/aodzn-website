'use client';

import React, { useEffect, useLayoutEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { heroVideoReady } from '../lib/heroVideoReady';
import { HomePageContent } from '../types';

const bgRowText = (word: string) => Array.from({ length: 6 }, () => word).join(' ');
const BG_ROWS = 12;
// Falls back to a single static word if the CMS field is empty, so the
// cycling/marquee animations always have something to render.
const FALLBACK_WORDS = ['AODZN'];

// Owns its own interval/state so the frequent re-renders driven by the
// progress bar (elsewhere in Loader) can't interrupt its enter/exit
// transitions mid-flight.
function CyclingWord({ words, active }: { words: string[]; active: boolean }) {
  const [wordIndex, setWordIndex] = useState(0);

  // mode="wait" runs exit (320ms) then enter (320ms) sequentially, so the
  // interval must exceed that combined ~640ms or a new word arrives before
  // the previous swap finishes, permanently truncating the enter animation.
  useEffect(() => {
    if (!active) return;
    const timer = window.setInterval(() => {
      setWordIndex((i) => (i + 1) % words.length);
    }, 1200);
    return () => window.clearInterval(timer);
  }, [active, words.length]);

  const word = active ? words[wordIndex] : words[0];

  return (
    <div className="overflow-hidden h-[1.3em] flex items-center text-[13vw] sm:text-6xl md:text-[160px]">
      <AnimatePresence mode="wait">
        <motion.span
          key={word}
          initial={{ y: '100%', opacity: 0 }}
          animate={{ y: '0%', opacity: 1 }}
          exit={{ y: '-100%', opacity: 0 }}
          transition={{ duration: 0.32, ease: [0.76, 0, 0.24, 1] }}
          className="block font-display font-medium uppercase text-white leading-none"
        >
          {word}
        </motion.span>
      </AnimatePresence>
    </div>
  );
}

function ProgressBar({ progress }: { progress: number }) {
  return (
    <div className="mt-8 flex items-start gap-6 w-full">
      <div className="flex-1 h-16 sm:h-24 md:h-32 lg:h-40 bg-neutral-800 shrink-0">
        <motion.div
          className="h-full bg-white/80"
          animate={{ width: `${progress}%` }}
          transition={{ duration: 0.25, ease: 'easeOut' }}
        />
      </div>
      {/* Font sizes here are picked to equal the bar's own h-* height in px at
          each breakpoint (leading-[1] makes line-height == font-size, so the
          text box height == font-size) - otherwise the two drift out of sync
          independently and the number no longer matches the bar's height. */}
      <span className="font-display font-medium text-white text-[64px] sm:text-8xl md:text-9xl lg:text-[200px] tabular-nums my-0! py-0! leading-[1]!">
        {Math.round(progress)}%
      </span>
    </div>
  );
}

interface LoaderProps {
  content: HomePageContent['loader'];
  onComplete?: () => void;
}

// Nav links are plain <a> tags (see Navbar.tsx), not next/link, so going
// back to "/" from another page is a full document load that re-executes
// this module - module-scoped state can't survive that. sessionStorage can,
// and the Navigation Timing API tells an explicit reload apart from a plain
// navigation, so the loader replays on reload but not when you just click
// back to the homepage.
const LOADER_SESSION_KEY = 'aodzn-loader-played';

function isHardReload() {
  const [entry] = performance.getEntriesByType('navigation') as PerformanceNavigationTiming[];
  return entry?.type === 'reload';
}

function hasLoaderPlayed() {
  if (isHardReload()) return false;
  try {
    return sessionStorage.getItem(LOADER_SESSION_KEY) === 'true';
  } catch {
    return false;
  }
}

function markLoaderPlayed() {
  try {
    sessionStorage.setItem(LOADER_SESSION_KEY, 'true');
  } catch {
    // sessionStorage unavailable (private mode, etc.) - loader just replays more often
  }
}

// useEffect fires after the browser has already painted, so on a repeat
// visit the "already played" bail-out below still shows one painted frame
// of the loader (plus its 0.9s exit slide) before disappearing - a visible
// flash. useLayoutEffect runs before that paint instead. (SSR can't run
// either hook, so this just aliases to useEffect there - React would only
// warn about useLayoutEffect on the server, which never actually executes.)
const useIsomorphicLayoutEffect = typeof window !== 'undefined' ? useLayoutEffect : useEffect;

export default function Loader({ content, onComplete }: LoaderProps) {
  const [progress, setProgress] = useState(0);
  // Starts false (matching SSR) rather than reading sessionStorage here, since
  // that's only available on the client and reading it during render would
  // mismatch the server-rendered markup.
  const [done, setDone] = useState(false);
  const [cycling, setCycling] = useState(true);
  // When bailing out because the loader already played, the exit transition
  // needs to be instant rather than the full 0.9s slide-up - otherwise a
  // repeat homepage visit still visibly plays the slide-away before
  // vanishing, even though the progress/video logic never runs. This has to
  // be state (not a ref): AnimatePresence captures exit props from the last
  // render where the element was still mounted, so `done` and this flag
  // can't flip in the same render - the effect below commits skipExit on
  // its own first, then a second layout effect flips `done` once that's
  // landed, so the exiting instance's own transition already reads 0.
  const [skipExit, setSkipExit] = useState(false);
  const cyclingWords = content.cyclingWords?.length ? content.cyclingWords : FALLBACK_WORDS;
  const backgroundWords = content.backgroundWords?.length ? content.backgroundWords : FALLBACK_WORDS;

  useIsomorphicLayoutEffect(() => {
    if (skipExit) {
      setDone(true);
      onComplete?.();
    }
  }, [skipExit]);

  useIsomorphicLayoutEffect(() => {
    if (hasLoaderPlayed()) {
      setSkipExit(true);
      return;
    }

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) {
      markLoaderPlayed();
      setSkipExit(true);
      return;
    }

    // Marked as played immediately (not on completion) so navigating away
    // in-app before the intro finishes doesn't leave the flag unset and
    // cause the loader to replay on every return trip to the homepage.
    markLoaderPlayed();

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const start = Date.now();
    const minDuration = 2200;
    // Don't let a slow/broken video hold the loader open indefinitely -
    // proceed anyway if it hasn't started playing within this window.
    const videoReadyTimeout = 6000;

    const progressTimer = window.setInterval(() => {
      setProgress((p) => (p >= 90 ? p : Math.min(p + Math.random() * 10 + 4, 90)));
    }, 180);

    let cancelled = false;
    const finish = () => {
      if (cancelled) return;
      const wait = Math.max(minDuration - (Date.now() - start), 0);
      window.setTimeout(() => {
        if (cancelled) return;
        window.clearInterval(progressTimer);
        setProgress(100);
        setCycling(false);
        window.setTimeout(() => {
          if (cancelled) return;
          setDone(true);
          onComplete?.();
          document.body.style.overflow = previousOverflow;
        }, 600);
      }, wait);
    };

    const windowLoaded = document.readyState === 'complete'
      ? Promise.resolve()
      : new Promise<void>((resolve) => window.addEventListener('load', () => resolve(), { once: true }));

    const videoReadyOrTimeout = Promise.race([
      heroVideoReady,
      new Promise<void>((resolve) => window.setTimeout(resolve, videoReadyTimeout)),
    ]);

    // Hold the loader open until the page has loaded AND the Hero video has
    // actually started playing, so there's no blank/frozen video the moment
    // it's revealed.
    Promise.all([windowLoaded, videoReadyOrTimeout]).then(finish);

    return () => {
      cancelled = true;
      window.clearInterval(progressTimer);
      document.body.style.overflow = previousOverflow;
      // A real cross-page navigation destroys this JS context outright and
      // never reaches this cleanup, so in production this only runs if the
      // component is genuinely unmounted before finishing. In dev, though,
      // React Strict Mode always mounts every effect twice - immediately
      // cleaning up the first (throwaway) pass - so without this, that
      // throwaway pass's markLoaderPlayed() call above would permanently
      // mark the loader played before the real, lasting pass ever runs,
      // making it skip itself on every visit, including the very first.
      try {
        sessionStorage.removeItem(LOADER_SESSION_KEY);
      } catch {
        // sessionStorage unavailable - nothing to revert
      }
    };
  }, []);

  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          initial={{ y: 0 }}
          exit={{ y: '-100%' }}
          transition={{ duration: skipExit ? 0 : 0.9, ease: [0.76, 0, 0.24, 1] }}
          className="fixed inset-0 z-[100] bg-black flex items-center justify-center overflow-hidden"
        >
          {/* Tiled background word texture */}
          <div className="absolute inset-0 flex flex-col justify-center gap-2 select-none pointer-events-none" aria-hidden="true">
            {Array.from({ length: BG_ROWS }).map((_, row) => {
              const rowText = bgRowText(backgroundWords[row % backgroundWords.length]);
              return (
                <div key={row} className="overflow-hidden shrink-0" style={{ height: 'clamp(56px, 9vw, 450px)' }}>
                  <motion.div
                    className="flex whitespace-nowrap font-display font-medium uppercase text-white/12 leading-none tracking-no"
                    style={{ fontSize: 'clamp(56px, 9vw, 450px)' }}
                    animate={{ x: row % 2 === 0 ? ['0%', '-50%'] : ['-50%', '0%'] }}
                    transition={{ duration: row % 2 === 0 ? 3 : 20, ease: 'linear', repeat: Infinity }}
                  >
                    <span className="pr-8">{rowText}</span>
                    <span className="pr-8">{rowText}</span>
                  </motion.div>
                </div>
              );
            })}
          </div>

          {/* Center content */}
          <div className="relative z-10 flex flex-col items-center px-6 w-full max-w-2xl">
            <CyclingWord words={cyclingWords} active={cycling} />
            <ProgressBar progress={progress} />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}