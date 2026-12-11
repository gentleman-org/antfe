'use client';

import type { ComponentProps, ReactNode } from 'react';
import { m, useMotionValue, useSpring } from 'motion/react';
import { Button } from '~/components/baseui/button';
import { PRESS_SCALE } from '~/components/motion/tokens';
import { useReducedMotionPreference } from '~/hooks/use-reduced-motion';
import { mergeClassName } from '~/lib/ui/class-name';

const ATTRACTION: number = 0.16;

// 保留基础按钮的尺寸、ref、禁用和表单语义，磁吸只属于可选效果层。
export function MagneticButton({ className, disabled, ...props }: Omit<ComponentProps<typeof Button>, 'render'>): ReactNode {
  const x = useMotionValue<number>(0);
  const y = useMotionValue<number>(0);
  const smoothX = useSpring(x, { stiffness: 280, damping: 24 });
  const smoothY = useSpring(y, { stiffness: 280, damping: 24 });
  const reduced = useReducedMotionPreference();
  function reset(): void {
    x.set(0);
    y.set(0);
  }
  return (
    <div
      className="effects-magnetic"
      onPointerMove={(event) => {
        if (reduced || disabled || event.pointerType === 'touch') return;
        const box = event.currentTarget.getBoundingClientRect();
        x.set((event.clientX - box.left - box.width / 2) * ATTRACTION);
        y.set((event.clientY - box.top - box.height / 2) * ATTRACTION);
      }}
      onPointerLeave={reset}
      onPointerCancel={reset}>
      <Button
        {...props}
        disabled={disabled}
        className={mergeClassName('effects-metallic', className)}
        render={<m.button style={{ x: reduced ? 0 : smoothX, y: reduced ? 0 : smoothY }} whileTap={reduced ? undefined : { scale: PRESS_SCALE }} />}
      />
    </div>
  );
}
