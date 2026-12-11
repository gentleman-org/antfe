'use client';

import { useEffect, useId, useRef, useState, type ReactNode } from 'react';
import { animate, m, useDragControls, useMotionValue } from 'motion/react';
import { MoreHorizontalIcon, XIcon } from 'lucide-react';
import { Button } from '~/components/baseui/button';
import { INSTANT, springs } from '~/components/motion/tokens';
import { useReducedMotionPreference } from '~/hooks/use-reduced-motion';

type SwipeActionsProps = { children: ReactNode; actions: ReactNode; label: string; openLabel: string; closeLabel: string; actionWidth: number };
const REVEAL_THRESHOLD: number = 0.4;

// 滑动只是快捷入口，始终提供可见按钮和方向键；隐藏操作不会进入Tab序列。
export function SwipeActions({ children, actions, label, openLabel, closeLabel, actionWidth }: SwipeActionsProps): ReactNode {
  if (!Number.isFinite(actionWidth) || actionWidth <= 0) throw new RangeError(`actionWidth必须为正数，收到：${actionWidth}`);
  const id = useId();
  const [open, setOpen] = useState<boolean>(false);
  const x = useMotionValue<number>(0);
  const controls = useDragControls();
  const reduced = useReducedMotionPreference();
  const stop = useRef<(() => void) | null>(null);
  useEffect(() => () => stop.current?.(), []);
  useEffect(() => {
    if (reduced) {
      stop.current?.();
      x.set(open ? -actionWidth : 0);
    }
  }, [reduced, open, actionWidth, x]);
  function settle(next: boolean): void {
    setOpen(next);
    stop.current?.();
    const animation = animate(x, next ? -actionWidth : 0, reduced ? INSTANT : springs.snappy);
    stop.current = () => animation.stop();
  }
  return (
    <div
      className="effects-swipe"
      role="group"
      tabIndex={0}
      aria-label={label}
      data-open={open}
      onKeyDown={(event) => {
        if (event.target !== event.currentTarget || !['ArrowLeft', 'ArrowRight', 'Escape'].includes(event.key)) return;
        event.preventDefault();
        settle(event.key === 'ArrowLeft');
      }}>
      <div id={id} className="effects-swipe-actions" style={{ width: actionWidth }} aria-hidden={!open} inert={!open}>
        {actions}
      </div>
      <m.div
        className="effects-swipe-content"
        style={{ x }}
        drag="x"
        dragControls={controls}
        dragListener={false}
        dragConstraints={{ left: -actionWidth, right: 0 }}
        dragElastic={reduced ? 0 : 0.08}
        dragMomentum={false}
        onDragEnd={() => settle(x.get() < -actionWidth * REVEAL_THRESHOLD)}
        onPointerDown={(event) => {
          if ((event.target as Element).closest('button, a, input, textarea, select')) return;
          stop.current?.();
          controls.start(event);
        }}>
        <div className="min-w-0 flex-1">{children}</div>
        <Button icon size="small" variant="ghost" aria-label={open ? closeLabel : openLabel} aria-expanded={open} aria-controls={id} onClick={() => settle(!open)}>
          {open ? <XIcon /> : <MoreHorizontalIcon />}
        </Button>
      </m.div>
    </div>
  );
}
