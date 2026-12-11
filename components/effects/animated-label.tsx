'use client';

import { useLayoutEffect, useRef, useState, type ReactNode } from 'react';
import { AnimatePresence, m } from 'motion/react';
import { CROSSFADE, INSTANT, springs } from '~/components/motion/tokens';
import { useReducedMotionPreference } from '~/hooks/use-reduced-motion';

type AnimatedLabelProps = { children: ReactNode; state: string };

// 外框按自然内容宽度过渡，文字只做位移和透明度切换，不随按钮拉伸。
export function AnimatedLabel({ children, state }: AnimatedLabelProps): ReactNode {
  const reduced: boolean = useReducedMotionPreference();
  const content = useRef<HTMLSpanElement>(null);
  const [width, setWidth] = useState<number | undefined>(undefined);
  useLayoutEffect(() => {
    const element: HTMLSpanElement | null = content.current;
    if (!element) return;
    const observer: ResizeObserver = new ResizeObserver(([entry]) => {
      if (entry) setWidth(entry.target.getBoundingClientRect().width);
    });
    observer.observe(element);
    return () => observer.disconnect();
  }, [state]);
  return (
    <m.span animate={{ width }} className="ui-state-label" transition={reduced ? INSTANT : springs.morph}>
      <AnimatePresence initial={false} mode="popLayout">
        <m.span
          key={state}
          ref={content}
          className="ui-state-label shrink-0"
          initial={{ opacity: 0, y: reduced ? 0 : 5, filter: reduced ? 'none' : 'blur(3px)' }}
          animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          exit={{ opacity: 0, y: reduced ? 0 : -5, filter: reduced ? 'none' : 'blur(3px)' }}
          transition={reduced ? INSTANT : CROSSFADE}>
          {children}
        </m.span>
      </AnimatePresence>
    </m.span>
  );
}
