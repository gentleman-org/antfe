'use client';

import { Autocomplete as P } from '@base-ui/react/autocomplete';
import type { ReactNode } from 'react';
import { usePortalContainer } from '~/lib/ui/portal';
import { useControlSize, type ControlSize } from '~/lib/ui/control-size';

export function Autocomplete({ items, label, emptyLabel, size }: { items: string[]; label: string; emptyLabel: string; size?: ControlSize }): ReactNode {
  const resolvedSize = useControlSize(size);
  const container = usePortalContainer();
  return (
    <P.Root items={items}>
      <P.Input data-slot="autocomplete-input" data-size={resolvedSize} className="ui-input" placeholder={label} aria-label={label} />
      <P.Portal container={container}>
        <P.Positioner className="z-50" sideOffset={4}>
          <P.Popup className="ui-popup ui-choice-popup min-w-(--anchor-width)">
            <P.Empty className="ui-choice-empty">{emptyLabel}</P.Empty>
            <P.List>
              {(value: string) => (
                <P.Item key={value} value={value} className="ui-menu-item">
                  {value}
                </P.Item>
              )}
            </P.List>
          </P.Popup>
        </P.Positioner>
      </P.Portal>
    </P.Root>
  );
}
