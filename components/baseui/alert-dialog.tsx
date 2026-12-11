'use client';

import type { ComponentProps, ReactNode } from 'react';
import { AlertDialog as P } from '@base-ui/react/alert-dialog';
import { XIcon } from 'lucide-react';
import { Button, buttonVariants } from './button';
import { mergeClassName } from '~/lib/ui/class-name';
import { usePortalContainer } from '~/lib/ui/portal';
import { useControlSize } from '~/lib/ui/control-size';

export const AlertDialog = P.Root;
export const AlertDialogTrigger = P.Trigger;
export const AlertDialogClose = P.Close;
export const AlertDialogPortal = P.Portal;

export function AlertDialogOverlay({ className, ...props }: ComponentProps<typeof P.Backdrop>): ReactNode {
  return <P.Backdrop data-slot="alert-dialog-overlay" className={mergeClassName('ui-backdrop', className)} {...props} />;
}
type ContentProps = ComponentProps<typeof P.Popup> & { showCloseButton?: boolean; size?: 'sm' | 'default' };
export function AlertDialogContent({ className, children, showCloseButton, size, ...props }: ContentProps): ReactNode {
  const container = usePortalContainer();
  return (
    <P.Portal container={container}>
      <AlertDialogOverlay />
      <P.Viewport className="ui-dialog-viewport">
        <P.Popup data-slot="alert-dialog-content" data-size={size} className={mergeClassName('ui-dialog', className)} {...props}>
          {children}
          {showCloseButton && (
            <P.Close render={<Button variant="ghost" icon size="small" />}>
              <XIcon />
              <span className="sr-only">Close</span>
            </P.Close>
          )}
        </P.Popup>
      </P.Viewport>
    </P.Portal>
  );
}
export function AlertDialogHeader({ className, ...props }: ComponentProps<'div'>): ReactNode {
  return <div data-slot="alert-dialog-header" className={mergeClassName('grid gap-2 pr-8', className)} {...props} />;
}
export function AlertDialogFooter({ className, ...props }: ComponentProps<'div'>): ReactNode {
  return <div data-slot="alert-dialog-footer" className={mergeClassName('mt-2 flex flex-wrap items-center justify-end gap-2', className)} {...props} />;
}
export function AlertDialogMedia({ className, ...props }: ComponentProps<'div'>): ReactNode {
  return <div data-slot="alert-dialog-media" className={mergeClassName('bg-muted grid size-10 place-items-center rounded-xl', className)} {...props} />;
}
export function AlertDialogTitle({ className, ...props }: ComponentProps<typeof P.Title>): ReactNode {
  return <P.Title data-slot="alert-dialog-title" className={mergeClassName('text-xl font-semibold tracking-tight', className)} {...props} />;
}
export function AlertDialogDescription({ className, ...props }: ComponentProps<typeof P.Description>): ReactNode {
  return <P.Description data-slot="alert-dialog-description" className={mergeClassName('text-muted-foreground text-sm leading-relaxed', className)} {...props} />;
}
export function AlertDialogAction({ className, variant, size, ...props }: ComponentProps<typeof P.Close> & Pick<ComponentProps<typeof Button>, 'variant' | 'size'>): ReactNode {
  const resolvedSize = useControlSize(size ?? undefined);
  return (
    <P.Close
      data-slot="alert-dialog-action"
      data-size={resolvedSize}
      className={mergeClassName(buttonVariants({ variant: variant ?? 'default', size: resolvedSize }), className)}
      {...props}
    />
  );
}
export function AlertDialogCancel({ className, variant, size, ...props }: ComponentProps<typeof P.Close> & Pick<ComponentProps<typeof Button>, 'variant' | 'size'>): ReactNode {
  const resolvedSize = useControlSize(size ?? undefined);
  return (
    <P.Close
      data-slot="alert-dialog-cancel"
      data-size={resolvedSize}
      className={mergeClassName(buttonVariants({ variant: variant ?? 'outline', size: resolvedSize }), className)}
      {...props}
    />
  );
}
