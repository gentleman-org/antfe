'use client';

import type { ComponentProps, ReactNode } from 'react';
import { Toggle as Primitive } from '@base-ui/react/toggle';
import { cva, type VariantProps } from 'class-variance-authority';
import { mergeClassName } from '~/lib/ui/class-name';
import { useControlSize } from '~/lib/ui/control-size';

export const toggleVariants = cva('ui-toggle', {
  variants: {
    variant: { default: '', outline: 'border border-border' },
    size: { small: 'h-(--control-small) px-2', default: 'h-(--control-default) px-3', large: 'h-(--control-large) px-4' },
  },
});
export function Toggle({ className, variant, size, ...props }: ComponentProps<typeof Primitive> & VariantProps<typeof toggleVariants>): ReactNode {
  const resolvedSize = useControlSize(size ?? undefined);
  return <Primitive data-size={resolvedSize} data-slot="toggle" className={mergeClassName(toggleVariants({ variant, size: resolvedSize }), className)} {...props} />;
}
