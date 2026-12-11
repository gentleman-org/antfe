'use client';

import type { ComponentProps, ReactNode } from 'react';
import { ContextMenu as P } from '@base-ui/react/context-menu';
import { CheckIcon, ChevronRightIcon } from 'lucide-react';
import { mergeClassName } from '~/lib/ui/class-name';
import { usePortalContainer } from '~/lib/ui/portal';
export const ContextMenu = P.Root;
export const ContextMenuTrigger = P.Trigger;
export const ContextMenuPortal = P.Portal;
export const ContextMenuGroup = P.Group;
export const ContextMenuRadioGroup = P.RadioGroup;
export const ContextMenuSub = P.SubmenuRoot;

type ContentProps = ComponentProps<typeof P.Popup> & Pick<ComponentProps<typeof P.Positioner>, 'side' | 'align' | 'sideOffset' | 'alignOffset'>;
export function ContextMenuContent({ className, children, align, side, sideOffset, alignOffset, ...props }: ContentProps): ReactNode {
  const container = usePortalContainer();
  return (
    <P.Portal container={container}>
      <P.Positioner side={side} align={align ?? 'start'} sideOffset={sideOffset ?? 6} alignOffset={alignOffset} className="z-50 outline-none">
        <P.Popup data-slot="context-menu-content" className={mergeClassName('ui-popup ui-menu', className)} {...props}>
          <P.Group>{children}</P.Group>
        </P.Popup>
      </P.Positioner>
    </P.Portal>
  );
}
export const ContextMenuSubContent = ContextMenuContent;
type ItemProps = ComponentProps<typeof P.Item> & { inset?: boolean; variant?: 'default' | 'destructive' };
export function ContextMenuItem({ className, inset, variant, ...props }: ItemProps): ReactNode {
  return <P.Item data-slot="context-menu-item" data-inset={inset} data-variant={variant} className={mergeClassName('ui-menu-item', className)} {...props} />;
}
export function ContextMenuCheckboxItem({ className, children, ...props }: ComponentProps<typeof P.CheckboxItem>): ReactNode {
  return (
    <P.CheckboxItem data-slot="context-menu-checkboxitem" className={mergeClassName('ui-menu-item justify-between', className)} {...props}>
      {children}
      <P.CheckboxItemIndicator>
        <CheckIcon className="size-4" />
      </P.CheckboxItemIndicator>
    </P.CheckboxItem>
  );
}
export function ContextMenuRadioItem({ className, children, ...props }: ComponentProps<typeof P.RadioItem>): ReactNode {
  return (
    <P.RadioItem data-slot="context-menu-radioitem" className={mergeClassName('ui-menu-item justify-between', className)} {...props}>
      {children}
      <P.RadioItemIndicator>
        <CheckIcon className="size-4" />
      </P.RadioItemIndicator>
    </P.RadioItem>
  );
}
export function ContextMenuSubTrigger({ className, children, ...props }: ComponentProps<typeof P.SubmenuTrigger>): ReactNode {
  return (
    <P.SubmenuTrigger data-slot="context-menu-sub-trigger" className={mergeClassName('ui-menu-item', className)} {...props}>
      {children}
      <ChevronRightIcon className="ml-auto size-4" />
    </P.SubmenuTrigger>
  );
}
export function ContextMenuLabel({ className, ...props }: ComponentProps<typeof P.GroupLabel>): ReactNode {
  return <P.GroupLabel className={mergeClassName('text-muted-foreground px-3 py-2 text-xs', className)} {...props} />;
}
export function ContextMenuSeparator({ className, ...props }: ComponentProps<typeof P.Separator>): ReactNode {
  return <P.Separator className={mergeClassName('bg-border my-1 h-px', className)} {...props} />;
}
export function ContextMenuShortcut({ className, ...props }: ComponentProps<'span'>): ReactNode {
  return <span className={mergeClassName('text-muted-foreground ml-auto text-xs', className)} {...props} />;
}
