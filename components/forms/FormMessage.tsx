'use client';

import type { ReactNode } from 'react';
import { cn } from '~/lib/utils';
import { AnimatePresence, m } from 'motion/react';
import { useReducedMotionPreference } from '~/hooks/use-reduced-motion';
import { INSTANT, springs } from '~/components/motion/tokens';

type FormMessageProps = { message: string; kind: 'error' | 'status'; className?: string };

// 错误使用 alert，普通反馈使用 status；空消息不创建占位或重复提示。
export function FormMessage({ message, kind, className }: FormMessageProps): ReactNode {
  const reduced: boolean = useReducedMotionPreference();
  return (
    <AnimatePresence initial={false}>
      {message && (
        <m.div
          key={kind}
          className="overflow-hidden"
          initial={{ height: 0, opacity: 0 }}
          animate={{ height: 'auto', opacity: 1 }}
          exit={{ height: 0, opacity: 0 }}
          transition={reduced ? INSTANT : springs.smooth}>
          {kind === 'error' ? (
            <p role="alert" className={cn('text-destructive text-xs', className)}>
              {message}
            </p>
          ) : (
            <p role="status" className={cn('text-muted-foreground text-xs', className)}>
              {message}
            </p>
          )}
        </m.div>
      )}
    </AnimatePresence>
  );
}
