'use client';

import type { ComponentProps, ReactNode } from 'react';
import { Separator as Primitive } from '@base-ui/react/separator';
import { mergeClassName } from '~/lib/ui/class-name';

export function Separator({ className, ...props }: ComponentProps<typeof Primitive>): ReactNode {
  return (
    <Primitive
      data-slot="separator"
      className={mergeClassName(
        'bg-border shrink-0 data-[orientation=horizontal]:h-px data-[orientation=horizontal]:w-full data-[orientation=vertical]:h-full data-[orientation=vertical]:w-px',
        className
      )}
      {...props}
    />
  );
}
