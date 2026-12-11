'use client';

import type { ComponentProps, ReactNode } from 'react';
import { Popover as P } from '@base-ui/react/popover';
import { mergeClassName } from '~/lib/ui/class-name';
import { usePortalContainer } from '~/lib/ui/portal';

export const Popover = P.Root;
export const PopoverTrigger = P.Trigger;
export const PopoverClose = P.Close;
export const PopoverTitle = P.Title;
export const PopoverDescription = P.Description;

type ContentProps = ComponentProps<typeof P.Popup> & Pick<ComponentProps<typeof P.Positioner>, 'side' | 'align' | 'sideOffset' | 'alignOffset'>;
// Positioner 独占定位 transform，Popup 独占进入/退出动画。
export function PopoverContent({ className, side, align, sideOffset, alignOffset, ...props }: ContentProps): ReactNode {
  const container = usePortalContainer();
  return (
    <P.Portal container={container}>
      <P.Positioner side={side} align={align ?? 'center'} sideOffset={sideOffset ?? 8} alignOffset={alignOffset} className="z-50 outline-none">
        <P.Popup data-slot="popover-content" className={mergeClassName('ui-popup w-72 p-4 text-sm', className)} {...props} />
      </P.Positioner>
    </P.Portal>
  );
}
