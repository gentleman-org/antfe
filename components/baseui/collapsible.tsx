'use client';

import type { ComponentProps, ReactNode } from 'react';
import { Collapsible as Primitive } from '@base-ui/react/collapsible';
import { mergeClassName } from '~/lib/ui/class-name';

// Base UI 保留状态、事件和 ref；本层只定义 NCUHOME 的呈现。
export function Collapsible({ className, ...props }: ComponentProps<typeof Primitive.Root>): ReactNode {
  return <Primitive.Root data-slot="collapsible" className={mergeClassName('', className)} {...props} />;
}

export function CollapsibleTrigger({ className, ...props }: ComponentProps<typeof Primitive.Trigger>): ReactNode {
  return <Primitive.Trigger data-slot="collapsible-trigger" className={mergeClassName('ui-trigger', className)} {...props} />;
}

export function CollapsibleContent({ className, ...props }: ComponentProps<typeof Primitive.Panel>): ReactNode {
  return <Primitive.Panel data-slot="collapsible-content" className={mergeClassName('ui-collapse', className)} {...props} />;
}
