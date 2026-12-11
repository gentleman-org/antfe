'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { animate, useMotionValue, type MotionValue } from 'motion/react';
import type { ActionStatus } from './action-button';

type HoldOptions = { duration: number; onConfirm: () => Promise<void>; disabled: boolean };
type HoldController = { status: ActionStatus; holding: boolean; progress: MotionValue<number>; blocked: boolean; begin: () => boolean; cancel: () => void };
const MILLISECONDS_PER_SECOND: number = 1000;

// 长按阈值决定何时提交，任务结果仍严格来自Promise；动画不伪造完成状态。
export function useHoldConfirm({ duration, onConfirm, disabled }: HoldOptions): HoldController {
  if (!Number.isFinite(duration) || duration <= 0) throw new RangeError(`长按duration必须为正数，收到：${duration}`);
  const [status, setStatus] = useState<ActionStatus>('idle');
  const [view, setView] = useState<{ disabled: boolean; holding: boolean }>({ disabled, holding: false });
  const held = useRef<boolean>(false);
  const busy = useRef<boolean>(false);
  const completed = useRef<boolean>(false);
  const mounted = useRef<boolean>(true);
  const timer = useRef<number | null>(null);
  const stop = useRef<(() => void) | null>(null);
  const progress = useMotionValue<number>(0);
  // 禁用属性变化时直接校准视图状态，effect只同步定时器和Motion外部系统。
  if (view.disabled !== disabled) setView({ disabled, holding: false });
  const stopHolding = useCallback((): void => {
    held.current = false;
    if (timer.current !== null) window.clearTimeout(timer.current);
    timer.current = null;
    stop.current?.();
    if (!busy.current && !completed.current) progress.set(0);
  }, [progress]);
  const cancel = useCallback((): void => {
    stopHolding();
    setView((previous) => ({ ...previous, holding: false }));
  }, [stopHolding]);
  useEffect(() => {
    mounted.current = true;
    return () => {
      mounted.current = false;
      if (timer.current !== null) window.clearTimeout(timer.current);
      stop.current?.();
    };
  }, []);
  useEffect(() => {
    if (disabled) stopHolding();
  }, [disabled, stopHolding]);
  async function commit(): Promise<void> {
    busy.current = true;
    setStatus('pending');
    try {
      await onConfirm();
      completed.current = true;
      if (mounted.current) setStatus('success');
    } catch (cause: unknown) {
      if (mounted.current) setStatus('error');
      console.warn('长按任务执行失败', { operation: 'hold_to_confirm', errorType: cause instanceof Error ? cause.name : typeof cause });
    } finally {
      busy.current = false;
    }
  }
  function begin(): boolean {
    if (disabled || held.current || busy.current || completed.current) return false;
    held.current = true;
    setView({ disabled, holding: true });
    setStatus('idle');
    progress.set(0);
    const animation = animate(progress, 1, { duration: duration / MILLISECONDS_PER_SECOND, ease: 'linear' });
    stop.current = () => animation.stop();
    timer.current = window.setTimeout(() => {
      timer.current = null;
      if (!held.current || !mounted.current) return;
      held.current = false;
      setView((previous) => ({ ...previous, holding: false }));
      progress.set(1);
      void commit();
    }, duration);
    return true;
  }
  return { status, holding: view.holding && !disabled, progress, blocked: disabled || status === 'pending' || status === 'success', begin, cancel };
}
