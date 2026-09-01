'use client';

import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { createRipple } from '../lib/animations';

const SIZE_CLASSES = {
  sm: 'px-6 sm:px-8 py-3 sm:py-4 text-lg sm:text-2xl',
  md: 'px-8 py-4 text-2xl sm:text-3xl',
  // Unlike sm/md, this used to be a flat text-4xl with no mobile step —
  // fine for short labels, but a longer one (e.g. "See where I've spoken")
  // could overflow/wrap awkwardly on a narrow phone screen.
  lg: 'px-6 sm:px-8 py-3 sm:py-4 text-2xl sm:text-3xl lg:text-4xl',
} as const;

const ICON_SIZE_CLASSES = {
  sm: 'w-4 h-4 sm:w-5 sm:h-5',
  md: 'w-5 h-5',
  lg: 'w-4 h-4',
} as const;

const VARIANT_CLASSES = {
  dark: 'bg-black text-white hover:bg-neutral-800',
  light: 'bg-white text-black hover:bg-neutral-200',
  // Site's blue accent — same color/hover treatment as the mobile "View All
  // Works" button in PortfolioSection.
  accent: 'bg-[#04a3cc] text-black hover:brightness-110',
} as const;

interface CtaButtonProps {
  label: string;
  // Renders as an <a> when provided, a <button> otherwise.
  href?: string;
  // For external hrefs — opens in a new tab with rel="noopener noreferrer".
  target?: '_blank';
  onClick?: () => void;
  size?: keyof typeof SIZE_CLASSES;
  variant?: keyof typeof VARIANT_CLASSES;
  dataCursor?: string;
  dataCursorText?: string;
  className?: string;
}

// The pill CTA used across the site (Hero, Footer, mega menu) — a ripple
// on click and an arrow that nudges up-right on hover, sized/colored via
// `size` and `variant` rather than re-declaring the whole class list at
// each call site.
export default function CtaButton({
  label,
  href,
  target,
  onClick,
  size = 'lg',
  variant = 'dark',
  dataCursor,
  dataCursorText,
  className = '',
}: CtaButtonProps) {
  const handleClick = (e: React.MouseEvent<HTMLElement>) => {
    createRipple(e);
    onClick?.();
  };

  const sharedClassName = `relative group inline-flex items-center gap-3 tracking-wide rounded-sm font-medium font-display uppercase hover:scale-105 active:scale-95 transition-all ripple-container ${SIZE_CLASSES[size]} ${VARIANT_CLASSES[variant]} ${className}`;

  const content = (
    <>
      <span>{label}</span>
      <ArrowUpRight className={`${ICON_SIZE_CLASSES[size]} group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform`} />
    </>
  );

  if (href) {
    return (
      <a
        href={href}
        target={target}
        rel={target === '_blank' ? 'noopener noreferrer' : undefined}
        onClick={handleClick}
        data-cursor={dataCursor}
        data-cursor-text={dataCursorText}
        className={sharedClassName}
      >
        {content}
      </a>
    );
  }

  return (
    <button onClick={handleClick} data-cursor={dataCursor} data-cursor-text={dataCursorText} className={sharedClassName}>
      {content}
    </button>
  );
}
