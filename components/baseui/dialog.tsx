'use client';

import type { ComponentProps, ReactNode } from 'react';
import { Dialog as P } from '@base-ui/react/dialog';
import { XIcon } from 'lucide-react';
import { Button } from './button';
import { mergeClassName } from '~/lib/ui/class-name';
import { usePortalContainer } from '~/lib/ui/portal';

export const Dialog = P.Root;
export const DialogTrigger = P.Trigger;
export const DialogClose = P.Close;
export const DialogPortal = P.Portal;

export function DialogOverlay({ className, ...props }: ComponentProps<typeof P.Backdrop>): ReactNode {
  return <P.Backdrop data-slot="dialog-overlay" className={mergeClassName('ui-backdrop', className)} {...props} />;
}
type ContentProps = ComponentProps<typeof P.Popup> & { showCloseButton?: boolean; size?: 'sm' | 'default' };
export function DialogContent({ className, children, showCloseButton, size, ...props }: ContentProps): ReactNode {
  const container = usePortalContainer();
  return (
    <P.Portal container={container}>
      <DialogOverlay />
      <P.Viewport className="ui-dialog-viewport">
        <P.Popup data-slot="dialog-content" data-size={size} className={mergeClassName('ui-dialog', className)} {...props}>
          {children}
          {(showCloseButton ?? true) && (
            <P.Close render={<Button variant="ghost" icon size="small" className="absolute top-3 right-3" />}>
              <XIcon />
              <span className="sr-only">Close</span>
            </P.Close>
          )}
        </P.Popup>
      </P.Viewport>
    </P.Portal>
  );
}
export function DialogHeader({ className, ...props }: ComponentProps<'div'>): ReactNode {
  return <div data-slot="dialog-header" className={mergeClassName('grid gap-2 pr-8', className)} {...props} />;
}
export function DialogFooter({ className, ...props }: ComponentProps<'div'>): ReactNode {
  return <div data-slot="dialog-footer" className={mergeClassName('mt-2 flex flex-wrap items-center justify-end gap-2', className)} {...props} />;
}
export function DialogMedia({ className, ...props }: ComponentProps<'div'>): ReactNode {
  return <div data-slot="dialog-media" className={mergeClassName('bg-muted grid size-10 place-items-center rounded-xl', className)} {...props} />;
}
export function DialogTitle({ className, ...props }: ComponentProps<typeof P.Title>): ReactNode {
  return <P.Title data-slot="dialog-title" className={mergeClassName('text-xl font-semibold tracking-tight', className)} {...props} />;
}
export function DialogDescription({ className, ...props }: ComponentProps<typeof P.Description>): ReactNode {
  return <P.Description data-slot="dialog-description" className={mergeClassName('text-muted-foreground text-sm leading-relaxed', className)} {...props} />;
}
