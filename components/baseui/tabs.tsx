'use client';

import type { ComponentProps, ReactNode } from 'react';
import { Tabs as Primitive } from '@base-ui/react/tabs';
import { cva, type VariantProps } from 'class-variance-authority';
import { mergeClassName } from '~/lib/ui/class-name';
import { ControlSizeProvider, useControlSize, type ControlSize } from '~/lib/ui/control-size';

export const Tabs = Primitive.Root;
export const tabsListVariants = cva('ui-tabs-list', { variants: { variant: { default: '', line: 'ui-tabs-line' } } });
export function TabsList({
  className,
  children,
  variant,
  size,
  ...props
}: ComponentProps<typeof Primitive.List> & VariantProps<typeof tabsListVariants> & { size?: ControlSize }): ReactNode {
  const resolvedSize = useControlSize(size);
  return (
    <ControlSizeProvider value={resolvedSize}>
      <Primitive.List data-slot="tabs-list" data-size={resolvedSize} className={mergeClassName(tabsListVariants({ variant }), className)} {...props}>
        <Primitive.Indicator data-slot="tabs-indicator" className="ui-tabs-indicator" />
        {children}
      </Primitive.List>
    </ControlSizeProvider>
  );
}
export function TabsTrigger({ className, size, ...props }: ComponentProps<typeof Primitive.Tab> & { size?: ControlSize }): ReactNode {
  const resolvedSize = useControlSize(size);
  return <Primitive.Tab data-size={resolvedSize} data-slot="tabs-trigger" className={mergeClassName('ui-tabs-trigger', className)} {...props} />;
}
export function TabsContent({ className, ...props }: ComponentProps<typeof Primitive.Panel>): ReactNode {
  return <Primitive.Panel data-slot="tabs-content" className={mergeClassName('ui-tabs-panel mt-4 outline-none', className)} {...props} />;
}
