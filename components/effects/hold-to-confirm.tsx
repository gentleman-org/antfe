'use client';

import { useId, type ComponentProps, type ReactNode } from 'react';
import { m } from 'motion/react';
import { CheckIcon, LoaderCircleIcon } from 'lucide-react';
import { Button } from '~/components/baseui/button';
import { mergeClassName } from '~/lib/ui/class-name';
import { useReducedMotionPreference } from '~/hooks/use-reduced-motion';
import type { ActionLabels } from './action-button';
import { useHoldConfirm } from './use-hold-confirm';

type HoldProps = Pick<ComponentProps<typeof Button>, 'size' | 'variant' | 'disabled' | 'className' | 'ref'> & {
  duration: number;
  labels: ActionLabels;
  instructions: string;
  onConfirm: () => Promise<void>;
};

// 松开、移出、失焦或系统取消都会取消长按；Space/Enter使用同一提交规则。
export function HoldToConfirm({ duration, labels, instructions, onConfirm, disabled, className, ...props }: HoldProps): ReactNode {
  const hintId = useId();
  const reduced = useReducedMotionPreference();
  const hold = useHoldConfirm({ duration, onConfirm, disabled: Boolean(disabled) });
  return (
    <span className="inline-flex">
      <Button
        {...props}
        type="button"
        disabled={disabled}
        aria-disabled={hold.blocked}
        aria-busy={hold.status === 'pending'}
        aria-label={labels[hold.status]}
        aria-describedby={hintId}
        data-status={hold.status}
        data-holding={hold.holding}
        data-reduced={reduced}
        className={mergeClassName('effects-hold', className)}
        onPointerDown={(event) => {
          if (event.button === 0 && event.isPrimary && hold.begin()) event.currentTarget.setPointerCapture(event.pointerId);
        }}
        onPointerMove={(event) => {
          const box = event.currentTarget.getBoundingClientRect();
          if (event.clientX < box.left || event.clientX > box.right || event.clientY < box.top || event.clientY > box.bottom) hold.cancel();
        }}
        onPointerUp={hold.cancel}
        onPointerCancel={hold.cancel}
        onLostPointerCapture={hold.cancel}
        onBlur={hold.cancel}
        onContextMenu={(event) => event.preventDefault()}
        onKeyDown={(event) => {
          if ((event.key === ' ' || event.key === 'Enter') && !event.repeat) {
            event.preventDefault();
            hold.begin();
          }
        }}
        onKeyUp={(event) => {
          if (event.key === ' ' || event.key === 'Enter') {
            event.preventDefault();
            hold.cancel();
          }
        }}>
        <m.span aria-hidden className="effects-hold-fill" style={{ scaleX: hold.progress }} />
        <span className="relative inline-flex items-center gap-2">
          {labels[hold.status]}
          {hold.status === 'success' && <CheckIcon />}
          {hold.status === 'pending' && <LoaderCircleIcon className="animate-spin motion-reduce:animate-none" />}
        </span>
      </Button>
      <span id={hintId} className="sr-only">
        {instructions}
      </span>
      <span role="status" className="sr-only">
        {hold.status === 'idle' ? '' : labels[hold.status]}
      </span>
    </span>
  );
}
