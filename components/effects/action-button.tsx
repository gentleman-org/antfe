'use client';

import { useEffect, useRef, useState, type ComponentProps, type ReactNode } from 'react';
import { ArrowRightIcon, CheckIcon, LoaderCircleIcon, RotateCcwIcon } from 'lucide-react';
import { Button } from '~/components/baseui/button';
import { AnimatedLabel } from './animated-label';

export type ActionStatus = 'idle' | 'pending' | 'success' | 'error';
export type ActionLabels = { idle: string; pending: string; success: string; error: string };
type ActionButtonProps = Omit<ComponentProps<typeof Button>, 'children' | 'onClick'> & {
  labels: ActionLabels;
  action: () => Promise<void>;
  onStatusChange?: (status: ActionStatus) => void;
  idleIcon?: ReactNode;
};

const ICONS = { idle: ArrowRightIcon, pending: LoaderCircleIcon, success: CheckIcon, error: RotateCcwIcon } as const;

// ref 在同一帧阻止重复任务；成功/失败严格取自调用方Promise，不用计时器假装完成。
export function ActionButton({ action, labels, onStatusChange, idleIcon, disabled, type, icon, ...props }: ActionButtonProps): ReactNode {
  const [status, setStatus] = useState<ActionStatus>('idle');
  const pending = useRef<boolean>(false);
  const mounted = useRef<boolean>(true);
  useEffect(() => {
    mounted.current = true;
    return () => {
      mounted.current = false;
    };
  }, []);
  const Icon = ICONS[status];
  async function run(): Promise<void> {
    if (pending.current || disabled) return;
    pending.current = true;
    setStatus('pending');
    onStatusChange?.('pending');
    try {
      await action();
      if (mounted.current) {
        setStatus('success');
        onStatusChange?.('success');
      }
    } catch (cause: unknown) {
      if (mounted.current) {
        setStatus('error');
        onStatusChange?.('error');
      }
      console.warn('组件任务执行失败', { operation: 'action_button', errorType: cause instanceof Error ? cause.name : typeof cause });
    } finally {
      pending.current = false;
    }
  }
  return (
    <Button
      {...props}
      icon={icon}
      type={type ?? 'button'}
      disabled={disabled}
      aria-busy={status === 'pending'}
      aria-disabled={disabled || status === 'pending'}
      data-status={status}
      aria-label={labels[status]}
      onClick={() => void run()}>
      <span aria-hidden="true">
        <AnimatedLabel state={status}>
          {!icon && <span>{labels[status]}</span>}
          {status === 'idle' && idleIcon ? idleIcon : <Icon className={status === 'pending' ? 'animate-spin motion-reduce:animate-none' : ''} aria-hidden="true" />}
        </AnimatedLabel>
      </span>
      <span role="status" className="sr-only">
        {status === 'idle' ? '' : labels[status]}
      </span>
    </Button>
  );
}
