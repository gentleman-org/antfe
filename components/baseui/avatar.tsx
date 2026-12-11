'use client';

import type { ComponentProps, ReactNode } from 'react';
import { Avatar as Primitive } from '@base-ui/react/avatar';
import { mergeClassName } from '~/lib/ui/class-name';
import { useControlSize, type ControlSize } from '~/lib/ui/control-size';

// Base UI 保留状态、事件和 ref；本层只定义 NCUHOME 的呈现。
export function Avatar({ className, size, ...props }: ComponentProps<typeof Primitive.Root> & { size?: ControlSize }): ReactNode {
  const resolvedSize = useControlSize(size);
  return (
    <Primitive.Root
      data-slot="avatar"
      data-size={resolvedSize}
      className={mergeClassName('bg-muted relative inline-flex size-(--control-height) shrink-0 overflow-hidden rounded-full', className)}
      {...props}
    />
  );
}

export function AvatarImage({ className, ...props }: ComponentProps<typeof Primitive.Image>): ReactNode {
  return <Primitive.Image data-slot="avatar-image" className={mergeClassName('size-full object-cover', className)} {...props} />;
}

export function AvatarFallback({ className, ...props }: ComponentProps<typeof Primitive.Fallback>): ReactNode {
  return (
    <Primitive.Fallback data-slot="avatar-fallback" className={mergeClassName('text-muted-foreground flex size-full items-center justify-center text-sm', className)} {...props} />
  );
}
