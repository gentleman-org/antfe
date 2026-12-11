'use client';
import type { ReactNode } from 'react';
import { Combobox as P } from '@base-ui/react/combobox';
import { CheckIcon, ChevronsUpDownIcon } from 'lucide-react';
import { Button } from '~/components/baseui/button';
import { usePortalContainer } from '~/lib/ui/portal';
import type { ChoiceOption } from '~/lib/ui/choice';
import { cn } from '~/lib/utils';
import { useControlSize, type ControlSize } from '~/lib/ui/control-size';

export type ComboboxProps = {
  className?: string;
  size?: ControlSize;
  options: readonly ChoiceOption[];
  value: string;
  onValueChange: (value: string) => void;
  label: string;
  placeholder: string;
  searchLabel: string;
  emptyLabel: string;
  disabled: boolean;
};
export function Combobox({ className, options, value, onValueChange, label, placeholder, searchLabel, emptyLabel, disabled, size }: ComboboxProps): ReactNode {
  const resolvedSize = useControlSize(size);
  const container = usePortalContainer();
  const items: string[] = options.map((option) => option.value);
  const text = (item: string): string => options.find((option) => option.value === item)?.label ?? item;
  return (
    <P.Root
      items={items}
      value={value || null}
      onValueChange={(next) => {
        if (next !== null) onValueChange(next);
      }}
      itemToStringLabel={text}
      disabled={disabled}>
      <P.Trigger aria-label={label} render={<Button size={resolvedSize} variant="outline" className={cn('w-full min-w-0 justify-between', className)} />}>
        <P.Value>{(selected: string | null) => (selected ? text(selected) : placeholder)}</P.Value>
        <ChevronsUpDownIcon className="text-muted-foreground size-4" />
      </P.Trigger>
      <P.Portal container={container}>
        <P.Positioner sideOffset={4} align="start" className="z-50">
          <P.Popup className="ui-popup ui-choice-popup min-w-(--anchor-width)">
            <P.Input data-size={resolvedSize} aria-label={searchLabel} placeholder={searchLabel} className="ui-input mb-1" />
            <P.Empty className="ui-choice-empty">{emptyLabel}</P.Empty>
            <P.List className="max-h-64 overflow-y-auto outline-none">
              {(item: string) => (
                <P.Item key={item} value={item} disabled={options.find((option) => option.value === item)?.disabled} className="ui-menu-item justify-between">
                  <span>{text(item)}</span>
                  <P.ItemIndicator>
                    <CheckIcon className="size-4" />
                  </P.ItemIndicator>
                </P.Item>
              )}
            </P.List>
          </P.Popup>
        </P.Positioner>
      </P.Portal>
    </P.Root>
  );
}
