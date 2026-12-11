import type { Transition } from 'motion/react';

// 共享物理参数只决定节奏；组件分别定义状态与几何，不给所有交互套同一种动画。
export const springs = {
  snappy: { type: 'spring', visualDuration: 0.26, bounce: 0 },
  smooth: { type: 'spring', visualDuration: 0.4, bounce: 0 },
  morph: { type: 'spring', visualDuration: 0.42, bounce: 0 },
  responsive: { type: 'spring', stiffness: 520, damping: 44 },
  gentle: { type: 'spring', stiffness: 340, damping: 34 },
} satisfies Record<string, Transition>;

export const INSTANT: Transition = { duration: 0 };
export const CROSSFADE: Transition = { duration: 0.16, ease: [0.22, 1, 0.36, 1] };
export const PRESS_SCALE: number = 0.97;
