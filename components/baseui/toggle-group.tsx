'use client';

import type { ComponentProps, ReactNode } from 'react';
import { ToggleGroup as Primitive } from '@base-ui/react/toggle-group';
import { Toggle } from '@base-ui/react/toggle';
import { type VariantProps } from 'class-variance-authority';
import { toggleVariants } from './toggle';
import { mergeClassName } from '~/lib/ui/class-name';
import { ControlSizeProvider, useControlSize, type ControlSize } from '~/lib/ui/control-size';

export function ToggleGroup({ className, size, ...props }: ComponentProps<typeof Primitive> & { size?: ControlSize }): ReactNode {
  const resolvedSize = useControlSize(size);
  return (
    <ControlSizeProvider value={resolvedSize}>
      <Primitive
        data-slot="toggle-group"
        data-size={resolvedSize}
        className={mergeClassName('bg-muted inline-flex flex-wrap gap-1 rounded-(--radius-control) p-1', className)}
        {...props}
      />
    </ControlSizeProvider>
  );
}
export function ToggleGroupItem({ className, variant, size, ...props }: ComponentProps<typeof Toggle> & VariantProps<typeof toggleVariants>): ReactNode {
  const resolvedSize = useControlSize(size ?? undefined);
  return <Toggle data-size={resolvedSize} data-slot="toggle-group-item" className={mergeClassName(toggleVariants({ variant, size: resolvedSize }), className)} {...props} />;
}
