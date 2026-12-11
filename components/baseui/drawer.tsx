'use client';
import type { ComponentProps, ReactNode } from 'react';
import { Drawer as P } from '@base-ui/react/drawer';
import { mergeClassName } from '~/lib/ui/class-name';
import { usePortalContainer } from '~/lib/ui/portal';
export const Drawer = P.Root;
export const DrawerTrigger = P.Trigger;
export const DrawerClose = P.Close;
export const DrawerPortal = P.Portal;
export const DrawerTitle = P.Title;
export const DrawerDescription = P.Description;
// 手势 transform 由 Base UI CSS variables 驱动，避免与 Motion 同属性竞争。
export function DrawerContent({ className, children, ...props }: ComponentProps<typeof P.Popup>): ReactNode {
  const container = usePortalContainer();
  return (
    <P.Portal container={container}>
      <P.Backdrop className="ui-backdrop ui-drawer-backdrop" />
      <P.Viewport className="ui-drawer-viewport">
        <P.Popup data-slot="drawer-content" className={mergeClassName('ui-drawer', className)} {...props}>
          <div className="bg-border-strong mx-auto my-3 h-1 w-10 rounded-full" />
          {children}
        </P.Popup>
      </P.Viewport>
    </P.Portal>
  );
}
export function DrawerHeader({ className, ...props }: ComponentProps<'div'>): ReactNode {
  return <div className={mergeClassName('grid gap-2 p-5', className)} {...props} />;
}
export function DrawerFooter({ className, ...props }: ComponentProps<'div'>): ReactNode {
  return <div className={mergeClassName('mt-auto flex flex-wrap justify-end gap-2 p-5', className)} {...props} />;
}
