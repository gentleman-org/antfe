'use client';
import { useRender } from '@base-ui/react/use-render';
import type { ReactElement } from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
export const badgeVariants = cva('inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-xs font-medium [&_svg]:size-3', {
  variants: {
    variant: {
      default: 'border-transparent bg-accent text-(--primary-text)',
      secondary: 'border-transparent bg-muted text-muted-foreground',
      destructive: 'border-transparent bg-destructive/12 text-destructive',
      outline: 'border-border text-foreground',
      ghost: 'border-transparent text-muted-foreground',
      link: 'border-transparent text-primary underline',
    },
  },
});
export function Badge({ render, ref, className, variant, ...props }: useRender.ComponentProps<'span'> & VariantProps<typeof badgeVariants>): ReactElement {
  return useRender({
    defaultTagName: 'span',
    render,
    ref,
    props: { ...props, 'data-slot': 'badge', className: badgeVariants({ variant: variant ?? 'default', className }) },
  });
}
