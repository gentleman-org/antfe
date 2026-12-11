'use client';
import type { ComponentProps, ReactNode } from 'react';
import { NavigationMenu as P } from '@base-ui/react/navigation-menu';
import { cva } from 'class-variance-authority';
import { ChevronDownIcon } from 'lucide-react';
import { mergeClassName } from '~/lib/ui/class-name';
import { usePortalContainer } from '~/lib/ui/portal';
import { ControlSizeProvider, useControlSize, type ControlSize } from '~/lib/ui/control-size';
export const navigationMenuTriggerStyle = cva('ui-trigger ui-toolbar-action cursor-pointer gap-1.5 rounded-lg hover:bg-accent data-popup-open:bg-accent');
export function NavigationMenuList({ className, ...props }: ComponentProps<typeof P.List>): ReactNode {
  return <P.List className={mergeClassName('border-border bg-card flex list-none flex-wrap gap-1 rounded-(--radius-control) border p-1', className)} {...props} />;
}
export const NavigationMenuItem = P.Item;
export const NavigationMenuLink = P.Link;
export function NavigationMenu({ className, children, size, ...props }: ComponentProps<typeof P.Root> & { size?: ControlSize }): ReactNode {
  const container = usePortalContainer();
  const resolvedSize = useControlSize(size);
  return (
    <ControlSizeProvider value={resolvedSize}>
      <P.Root data-slot="navigation-menu" className={mergeClassName('relative w-fit max-w-full', className)} {...props}>
        {children}
        <P.Portal container={container}>
          <P.Positioner className="ui-navigation-positioner z-50" sideOffset={4}>
            <P.Popup className="ui-popup ui-navigation-popup overflow-hidden">
              <P.Viewport className="ui-navigation-viewport" />
            </P.Popup>
          </P.Positioner>
        </P.Portal>
      </P.Root>
    </ControlSizeProvider>
  );
}
export function NavigationMenuTrigger({ className, children, size, ...props }: ComponentProps<typeof P.Trigger> & { size?: ControlSize }): ReactNode {
  const resolvedSize = useControlSize(size);
  return (
    <P.Trigger data-slot="navigation-menu-trigger" data-size={resolvedSize} className={mergeClassName(navigationMenuTriggerStyle(), className)} {...props}>
      {children}
      <P.Icon>
        <ChevronDownIcon className="size-3" />
      </P.Icon>
    </P.Trigger>
  );
}
export function NavigationMenuContent({ className, ...props }: ComponentProps<typeof P.Content>): ReactNode {
  return <P.Content data-slot="navigation-menu-content" className={mergeClassName('w-52 max-w-[calc(100vw-24px)] p-1', className)} {...props} />;
}
