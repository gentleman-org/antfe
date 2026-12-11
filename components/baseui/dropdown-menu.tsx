'use client';

import type { ComponentProps, ReactNode } from 'react';
import { Menu as P } from '@base-ui/react/menu';
import { CheckIcon, ChevronRightIcon } from 'lucide-react';
import { mergeClassName } from '~/lib/ui/class-name';
import { usePortalContainer } from '~/lib/ui/portal';
export const DropdownMenu = P.Root;
export const DropdownMenuTrigger = P.Trigger;
export const DropdownMenuPortal = P.Portal;
export const DropdownMenuGroup = P.Group;
export const DropdownMenuRadioGroup = P.RadioGroup;
export const DropdownMenuSub = P.SubmenuRoot;

type ContentProps = ComponentProps<typeof P.Popup> & Pick<ComponentProps<typeof P.Positioner>, 'side' | 'align' | 'sideOffset' | 'alignOffset' | 'positionMethod'>;
export function DropdownMenuContent({ className, children, align, side, sideOffset, alignOffset, positionMethod, ...props }: ContentProps): ReactNode {
  const container = usePortalContainer();
  return (
    <P.Portal container={container}>
      <P.Positioner side={side} align={align ?? 'start'} sideOffset={sideOffset ?? 6} alignOffset={alignOffset} positionMethod={positionMethod} className="z-50 outline-none">
        <P.Popup data-slot="dropdown-menu-content" className={mergeClassName('ui-popup ui-menu', className)} {...props}>
          <P.Group>{children}</P.Group>
        </P.Popup>
      </P.Positioner>
    </P.Portal>
  );
}
export const DropdownMenuSubContent = DropdownMenuContent;
type ItemProps = ComponentProps<typeof P.Item> & { inset?: boolean; variant?: 'default' | 'destructive' };
export function DropdownMenuItem({ className, inset, variant, ...props }: ItemProps): ReactNode {
  return <P.Item data-slot="dropdown-menu-item" data-inset={inset} data-variant={variant} className={mergeClassName('ui-menu-item', className)} {...props} />;
}
export function DropdownMenuCheckboxItem({ className, children, ...props }: ComponentProps<typeof P.CheckboxItem>): ReactNode {
  return (
    <P.CheckboxItem data-slot="dropdown-menu-checkboxitem" className={mergeClassName('ui-menu-item justify-between', className)} {...props}>
      {children}
      <P.CheckboxItemIndicator>
        <CheckIcon className="size-4" />
      </P.CheckboxItemIndicator>
    </P.CheckboxItem>
  );
}
export function DropdownMenuRadioItem({ className, children, ...props }: ComponentProps<typeof P.RadioItem>): ReactNode {
  return (
    <P.RadioItem data-slot="dropdown-menu-radioitem" className={mergeClassName('ui-menu-item justify-between', className)} {...props}>
      {children}
      <P.RadioItemIndicator>
        <CheckIcon className="size-4" />
      </P.RadioItemIndicator>
    </P.RadioItem>
  );
}
export function DropdownMenuSubTrigger({ className, children, ...props }: ComponentProps<typeof P.SubmenuTrigger>): ReactNode {
  return (
    <P.SubmenuTrigger data-slot="dropdown-menu-sub-trigger" className={mergeClassName('ui-menu-item', className)} {...props}>
      {children}
      <ChevronRightIcon className="ml-auto size-4" />
    </P.SubmenuTrigger>
  );
}
export function DropdownMenuLabel({ className, ...props }: ComponentProps<typeof P.GroupLabel>): ReactNode {
  return <P.GroupLabel data-slot="dropdown-menu-label" className={mergeClassName('text-muted-foreground px-3 py-2 text-xs', className)} {...props} />;
}
export function DropdownMenuSeparator({ className, ...props }: ComponentProps<typeof P.Separator>): ReactNode {
  return <P.Separator className={mergeClassName('bg-border my-1 h-px', className)} {...props} />;
}
export function DropdownMenuShortcut({ className, ...props }: ComponentProps<'span'>): ReactNode {
  return <span className={mergeClassName('text-muted-foreground ml-auto text-xs', className)} {...props} />;
}
