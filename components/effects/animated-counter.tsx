'use client';

import { useId, type ReactNode } from 'react';
import { AnimatePresence, m } from 'motion/react';
import { INSTANT, springs } from '~/components/motion/tokens';
import { useReducedMotionPreference } from '~/hooks/use-reduced-motion';

type AnimatedCounterProps = { value: number; locale: string; options: Intl.NumberFormatOptions; className?: string };

// 数位独立滚动，读屏器只读取完整最终值，不逐帧播报。
export function AnimatedCounter({ value, locale, options, className }: AnimatedCounterProps): ReactNode {
  const reduced: boolean = useReducedMotionPreference();
  const scope: string = useId();
  const formatted: string = new Intl.NumberFormat(locale, options).format(value);
  return (
    <span className={`ui-counter ${className ?? ''}`} aria-label={formatted}>
      <span className="sr-only">{formatted}</span>
      <span aria-hidden="true" className="inline-flex">
        {Array.from(formatted).map((character, index) => (
          <span key={`${scope}-${formatted.length - index}`} className="ui-counter-column">
            <AnimatePresence initial={false} mode="popLayout">
              <m.span
                key={character}
                className="inline-block"
                initial={{ y: reduced ? 0 : '80%', opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: reduced ? 0 : '-80%', opacity: 0 }}
                transition={reduced ? INSTANT : springs.snappy}>
                {character}
              </m.span>
            </AnimatePresence>
          </span>
        ))}
      </span>
    </span>
  );
}
