'use client';

import type { ComponentProps, ReactNode } from 'react';
import { Progress as Primitive } from '@base-ui/react/progress';
import { mergeClassName } from '~/lib/ui/class-name';

export function Progress({ className, value, ...props }: ComponentProps<typeof Primitive.Root>): ReactNode {
  return (
    <Primitive.Root data-slot="progress" value={value} className={mergeClassName('w-full', className)} {...props}>
      <Primitive.Track className="bg-input h-1.5 overflow-hidden rounded-full">
        <Primitive.Indicator
          data-slot="progress-indicator"
          className="bg-primary h-full transition-[width] duration-300 data-indeterminate:w-1/3 data-indeterminate:animate-pulse"
        />
      </Primitive.Track>
    </Primitive.Root>
  );
}
