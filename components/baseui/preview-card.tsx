'use client';

import type { ComponentProps, ReactNode } from 'react';
import { PreviewCard as P } from '@base-ui/react/preview-card';
import { mergeClassName } from '~/lib/ui/class-name';
import { usePortalContainer } from '~/lib/ui/portal';

export const PreviewCard = P.Root;
export const PreviewCardTrigger = P.Trigger;

type ContentProps = ComponentProps<typeof P.Popup> & Pick<ComponentProps<typeof P.Positioner>, 'side' | 'align' | 'sideOffset' | 'alignOffset'>;
// Positioner 独占定位 transform，Popup 独占进入/退出动画。
export function PreviewCardContent({ className, side, align, sideOffset, alignOffset, ...props }: ContentProps): ReactNode {
  const container = usePortalContainer();
  return (
    <P.Portal container={container}>
      <P.Positioner side={side} align={align ?? 'center'} sideOffset={sideOffset ?? 8} alignOffset={alignOffset} className="z-50 outline-none">
        <P.Popup data-slot="hover-card-content" className={mergeClassName('ui-popup w-72 p-4 text-sm', className)} {...props} />
      </P.Positioner>
    </P.Portal>
  );
}
