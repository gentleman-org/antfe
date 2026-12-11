'use client';

import type { ReactNode } from 'react';
import { m } from 'motion/react';
import { useReducedMotionPreference } from '~/hooks/use-reduced-motion';

const REVEAL_DISTANCE: number = 16;
const REVEAL_DURATION: number = 0.55;
const REVEAL_EASE: readonly [number, number, number, number] = [0.16, 1, 0.3, 1];

type RevealProps = { children: ReactNode; className: string; delay: number };

// 服务端内容始终可读；进入视口后仅动画透明度和位移，不改变布局尺寸。
export function Reveal({ children, className, delay }: RevealProps): ReactNode {
  const reduced: boolean = useReducedMotionPreference();
  return (
    <m.div
      className={`ui-reveal ${className}`}
      initial={false}
      whileInView={reduced ? { opacity: 1 } : { opacity: [0.35, 1], y: [REVEAL_DISTANCE, 0] }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: reduced ? 0 : REVEAL_DURATION, delay: reduced ? 0 : delay, ease: REVEAL_EASE }}>
      {children}
    </m.div>
  );
}
