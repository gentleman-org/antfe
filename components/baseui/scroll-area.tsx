'use client';

import type { ComponentProps, ReactNode } from 'react';
import { ScrollArea as Primitive } from '@base-ui/react/scroll-area';
import { mergeClassName } from '~/lib/ui/class-name';

export function ScrollArea({ className, ...props }: ComponentProps<typeof Primitive.Root>): ReactNode {
  return (
    <Primitive.Root
      data-slot="scroll-area"
      className={mergeClassName('border-border bg-card relative min-w-0 overflow-hidden rounded-(--radius-control) border', className)}
      {...props}
    />
  );
}

export function ScrollAreaViewport({ className, ...props }: ComponentProps<typeof Primitive.Viewport>): ReactNode {
  return (
    <Primitive.Viewport
      data-slot="scroll-area-viewport"
      className={mergeClassName('focus-visible:ring-ring size-full rounded-[inherit] outline-none focus-visible:ring-2 focus-visible:ring-inset', className)}
      {...props}
    />
  );
}

export const ScrollAreaContent = Primitive.Content;

export function ScrollBar({ className, ...props }: ComponentProps<typeof Primitive.Scrollbar>): ReactNode {
  return (
    <Primitive.Scrollbar
      data-slot="scroll-bar"
      className={mergeClassName(
        'flex w-2.5 touch-none p-0.5 data-[orientation=horizontal]:h-2.5 data-[orientation=horizontal]:w-auto data-[orientation=horizontal]:flex-col',
        className
      )}
      {...props}
    />
  );
}

export function ScrollThumb({ className, ...props }: ComponentProps<typeof Primitive.Thumb>): ReactNode {
  return <Primitive.Thumb data-slot="scroll-thumb" className={mergeClassName('bg-muted-foreground/45 flex-1 rounded-full', className)} {...props} />;
}
