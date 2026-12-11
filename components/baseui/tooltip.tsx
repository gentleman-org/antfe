'use client';

import type { ComponentProps, ReactNode } from 'react';
import { Tooltip as P } from '@base-ui/react/tooltip';
import { mergeClassName } from '~/lib/ui/class-name';
import { usePortalContainer } from '~/lib/ui/portal';

export const Tooltip = P.Root;
export const TooltipTrigger = P.Trigger;
export const TooltipProvider = P.Provider;

type ContentProps = ComponentProps<typeof P.Popup> & Pick<ComponentProps<typeof P.Positioner>, 'side' | 'align' | 'sideOffset' | 'alignOffset'>;
// Positioner 独占定位 transform，Popup 独占进入/退出动画。
export function TooltipContent({ className, side, align, sideOffset, alignOffset, ...props }: ContentProps): ReactNode {
  const container = usePortalContainer();
  return (
    <P.Portal container={container}>
      <P.Positioner side={side} align={align ?? 'center'} sideOffset={sideOffset ?? 8} alignOffset={alignOffset} className="z-50 outline-none">
        <P.Popup data-slot="tooltip-content" className={mergeClassName('ui-popup px-3 py-2 text-xs', className)} {...props} />
      </P.Positioner>
    </P.Portal>
  );
}
