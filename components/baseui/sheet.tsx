'use client';
import type { ComponentProps, ReactNode } from 'react';
import { Dialog as P } from '@base-ui/react/dialog';
import { XIcon } from 'lucide-react';
import { Button } from './button';
import { mergeClassName } from '~/lib/ui/class-name';
import { usePortalContainer } from '~/lib/ui/portal';
export const Sheet = P.Root;
export const SheetTrigger = P.Trigger;
export const SheetClose = P.Close;
export const SheetTitle = P.Title;
export const SheetDescription = P.Description;
export function SheetContent({
  className,
  children,
  side,
  showCloseButton,
  showBackdrop,
  ...props
}: ComponentProps<typeof P.Popup> & { side?: 'left' | 'right' | 'top' | 'bottom'; showCloseButton?: boolean; showBackdrop?: boolean }): ReactNode {
  const container = usePortalContainer();
  return (
    <P.Portal container={container}>
      {showBackdrop !== false && <P.Backdrop className="ui-backdrop" />}
      <P.Popup data-slot="sheet-content" data-side={side ?? 'right'} className={mergeClassName('ui-sheet', className)} {...props}>
        {children}
        {(showCloseButton ?? true) && (
          <P.Close render={<Button icon size="small" variant="ghost" className="absolute top-3 right-3" />}>
            <XIcon />
            <span className="sr-only">Close</span>
          </P.Close>
        )}
      </P.Popup>
    </P.Portal>
  );
}
export function SheetHeader({ className, ...props }: ComponentProps<'div'>): ReactNode {
  return <div className={mergeClassName('grid gap-2 p-5 pr-14', className)} {...props} />;
}
export function SheetFooter({ className, ...props }: ComponentProps<'div'>): ReactNode {
  return <div className={mergeClassName('mt-auto flex gap-2 p-5', className)} {...props} />;
}
