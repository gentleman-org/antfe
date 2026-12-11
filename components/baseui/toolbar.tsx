'use client';

import type { ComponentProps, ReactNode } from 'react';
import { Toolbar as Primitive } from '@base-ui/react/toolbar';
import { mergeClassName } from '~/lib/ui/class-name';
import { ControlSizeProvider, useControlSize, type ControlSize } from '~/lib/ui/control-size';

// Base UI 保留状态、事件和 ref；本层只定义 NCUHOME 的呈现。
export function Toolbar({ className, size, ...props }: ComponentProps<typeof Primitive.Root> & { size?: ControlSize }): ReactNode {
  const resolvedSize = useControlSize(size);
  return (
    <ControlSizeProvider value={resolvedSize}>
      <Primitive.Root
        data-slot="toolbar"
        className={mergeClassName('border-border bg-card inline-flex w-fit max-w-full flex-wrap items-center gap-1 rounded-(--radius-control) border p-1', className)}
        {...props}
      />
    </ControlSizeProvider>
  );
}

export function ToolbarButton({ className, size, ...props }: ComponentProps<typeof Primitive.Button> & { size?: ControlSize }): ReactNode {
  const resolvedSize = useControlSize(size);
  return (
    <Primitive.Button
      data-size={resolvedSize}
      data-slot="toolbar-button"
      className={mergeClassName('ui-trigger ui-toolbar-action hover:bg-accent aria-pressed:bg-accent aria-pressed:text-primary cursor-pointer rounded-lg text-sm', className)}
      {...props}
    />
  );
}

export function ToolbarLink({ className, size, ...props }: ComponentProps<typeof Primitive.Link> & { size?: ControlSize }): ReactNode {
  const resolvedSize = useControlSize(size);
  return <Primitive.Link data-size={resolvedSize} data-slot="toolbar-link" className={mergeClassName('ui-trigger ui-toolbar-action rounded-lg text-sm', className)} {...props} />;
}

export function ToolbarGroup({ className, ...props }: ComponentProps<typeof Primitive.Group>): ReactNode {
  return <Primitive.Group data-slot="toolbar-group" className={mergeClassName('flex items-center gap-1', className)} {...props} />;
}

export function ToolbarSeparator({ className, ...props }: ComponentProps<typeof Primitive.Separator>): ReactNode {
  return <Primitive.Separator data-slot="toolbar-separator" className={mergeClassName('bg-border mx-1 h-5 w-px shrink-0', className)} {...props} />;
}
