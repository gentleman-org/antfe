'use client';

import { useRef, type ComponentProps, type ReactNode } from 'react';
import { m, useMotionValue, useSpring } from 'motion/react';
import { Slider } from '~/components/baseui/slider';
import { useReducedMotionPreference } from '~/hooks/use-reduced-motion';

const MAX_OFFSET: number = 18;
const ELASTICITY: number = 0.18;

// Base UI约束真实数值；拖出边界时仅移动视觉外壳，结束/取消后归位。
export function ElasticSlider(props: ComponentProps<typeof Slider>): ReactNode {
  const dragging = useRef<boolean>(false);
  const offset = useMotionValue<number>(0);
  const elastic = useSpring(offset, { stiffness: 420, damping: 28 });
  const reduced = useReducedMotionPreference();
  function reset(): void {
    dragging.current = false;
    offset.set(0);
  }
  return (
    <m.div
      className="effects-elastic"
      style={{ x: reduced ? 0 : elastic }}
      onPointerDown={() => {
        if (!props.disabled) dragging.current = true;
      }}
      onPointerMove={(event) => {
        if (!dragging.current || reduced) return;
        const box = event.currentTarget.getBoundingClientRect();
        const distance = event.clientX < box.left ? event.clientX - box.left : event.clientX > box.right ? event.clientX - box.right : 0;
        offset.set(Math.max(-MAX_OFFSET, Math.min(MAX_OFFSET, distance * ELASTICITY)));
      }}
      onPointerUp={reset}
      onPointerCancel={reset}
      onLostPointerCapture={reset}>
      <Slider {...props} />
    </m.div>
  );
}
