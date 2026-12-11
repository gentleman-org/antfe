'use client';

import type { ComponentProps, ReactNode } from 'react';
import { Fieldset as Primitive } from '@base-ui/react/fieldset';
import { mergeClassName } from '~/lib/ui/class-name';

// Base UI 保留状态、事件和 ref；本层只定义 NCUHOME 的呈现。
export function Fieldset({ className, ...props }: ComponentProps<typeof Primitive.Root>): ReactNode {
  return <Primitive.Root data-slot="fieldset" className={mergeClassName('grid gap-4 border-0', className)} {...props} />;
}

export function FieldsetLegend({ className, ...props }: ComponentProps<typeof Primitive.Legend>): ReactNode {
  return <Primitive.Legend data-slot="fieldset-legend" className={mergeClassName('mb-3 text-sm font-medium', className)} {...props} />;
}
