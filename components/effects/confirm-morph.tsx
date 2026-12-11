'use client';

import { useEffect, useRef, useState, type ReactNode } from 'react';
import { AnimatePresence, m } from 'motion/react';
import { Button } from '~/components/baseui/button';
import { INSTANT, springs } from '~/components/motion/tokens';
import { useReducedMotionPreference } from '~/hooks/use-reduced-motion';
import { ActionButton, type ActionLabels, type ActionStatus } from './action-button';

type ConfirmMorphProps = { label: string; prompt: string; cancelLabel: string; labels: ActionLabels; action: () => Promise<void>; disabled: boolean };

// 展开只提出问题；独立确认按钮才会调用任务，Escape/取消始终归还原始焦点。
export function ConfirmMorph({ label, prompt, cancelLabel, labels, action, disabled }: ConfirmMorphProps): ReactNode {
  const [asking, setAsking] = useState<boolean>(false);
  const [status, setStatus] = useState<ActionStatus>('idle');
  const trigger = useRef<HTMLButtonElement>(null);
  const group = useRef<HTMLDivElement>(null);
  const wasAsking = useRef<boolean>(false);
  const reduced: boolean = useReducedMotionPreference();
  useEffect(() => {
    if (asking) group.current?.querySelector<HTMLButtonElement>('[data-confirm-action]')?.focus();
    else if (wasAsking.current) trigger.current?.focus({ preventScroll: true });
    wasAsking.current = asking;
  }, [asking]);
  return (
    <m.div layout="size" className="ui-action-shell" transition={reduced ? INSTANT : springs.morph}>
      <AnimatePresence initial={false} mode="popLayout">
        {asking ? (
          <m.div
            key="confirm"
            ref={group}
            role="group"
            aria-label={prompt}
            className="ui-confirm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onKeyDown={(event) => {
              if (event.key === 'Escape' && status !== 'pending') setAsking(false);
            }}>
            <span className="ui-confirm-prompt">{prompt}</span>
            <ActionButton
              data-confirm-action
              labels={labels}
              action={action}
              variant="destructive"
              size="small"
              disabled={disabled}
              onStatusChange={setStatus}
              onKeyDown={(event) => {
                if (event.repeat && ['Enter', ' '].includes(event.key)) event.preventDefault();
              }}
            />
            <Button size="small" variant="ghost" type="button" disabled={status === 'pending'} onClick={() => setAsking(false)}>
              {cancelLabel}
            </Button>
          </m.div>
        ) : (
          <m.div key="trigger" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <Button ref={trigger} type="button" variant="destructive" disabled={disabled} onClick={() => setAsking(true)}>
              {label}
            </Button>
          </m.div>
        )}
      </AnimatePresence>
    </m.div>
  );
}
