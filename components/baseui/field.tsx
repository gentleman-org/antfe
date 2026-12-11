'use client';

import type { ComponentProps, ReactNode } from 'react';
import { Field as Primitive } from '@base-ui/react/field';
import { mergeClassName } from '~/lib/ui/class-name';

// Base UI 保留状态、事件和 ref；本层只定义 NCUHOME 的呈现。
export function Field({ className, orientation, ...props }: ComponentProps<typeof Primitive.Root> & { orientation?: 'horizontal' | 'vertical' }): ReactNode {
  return (
    <Primitive.Root
      data-slot="field"
      data-orientation={orientation}
      className={mergeClassName(orientation === 'horizontal' ? 'flex items-center gap-3' : 'grid gap-2', className)}
      {...props}
    />
  );
}

export function FieldLabel({ className, ...props }: ComponentProps<typeof Primitive.Label>): ReactNode {
  return <Primitive.Label data-slot="field-label" className={mergeClassName('text-sm font-medium', className)} {...props} />;
}

export function FieldDescription({ className, ...props }: ComponentProps<typeof Primitive.Description>): ReactNode {
  return <Primitive.Description data-slot="field-description" className={mergeClassName('text-muted-foreground text-sm', className)} {...props} />;
}

export function FieldError({ className, ...props }: ComponentProps<typeof Primitive.Error>): ReactNode {
  return <Primitive.Error data-slot="field-error" className={mergeClassName('text-destructive text-sm', className)} {...props} />;
}

export function FieldGroup({ className, ...props }: ComponentProps<'div'>): ReactNode {
  return <div data-slot="field-group" className={mergeClassName('grid gap-5', className)} {...props} />;
}
