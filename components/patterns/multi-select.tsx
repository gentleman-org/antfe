'use client';
import { useState, type ReactNode } from 'react';
import { AnimatePresence, m } from 'motion/react';
import { CheckIcon, PlusIcon, XIcon } from 'lucide-react';
import { Button } from '~/components/baseui/button';
import { Combobox as P } from '@base-ui/react/combobox';
import { usePortalContainer } from '~/lib/ui/portal';
import { INSTANT, springs } from '~/components/motion/tokens';
import { useReducedMotionPreference } from '~/hooks/use-reduced-motion';
import type { ChoiceOption } from '~/lib/ui/choice';
import { useControlSize, type ControlSize } from '~/lib/ui/control-size';

type MultiSelectProps = {
  size?: ControlSize;
  options: readonly ChoiceOption[];
  value: readonly string[];
  onValueChange: (value: string[]) => void;
  label: string;
  searchLabel: string;
  emptyLabel: string;
  removeLabel: string;
  disabled: boolean;
};
export function MultiSelect({ options, value, onValueChange, label, searchLabel, emptyLabel, removeLabel, disabled, size }: MultiSelectProps): ReactNode {
  const resolvedSize = useControlSize(size);
  const container = usePortalContainer();
  const items: string[] = options.map((item) => item.value);
  const text = (item: string): string => options.find((option) => option.value === item)?.label ?? item;
  return (
    <P.Root multiple items={items} value={value} onValueChange={onValueChange} itemToStringLabel={text} disabled={disabled}>
      <div className="grid gap-2">
        <P.Chips className="flex flex-wrap gap-2">
          {value.map((item) => (
            <P.Chip key={item} className="ui-chip">
              {text(item)}
              <P.ChipRemove aria-label={removeLabel + ' ' + text(item)}>
                <XIcon className="size-3" />
              </P.ChipRemove>
            </P.Chip>
          ))}
        </P.Chips>
        <P.Trigger aria-label={label} render={<Button variant="outline" size={resolvedSize} className="w-fit" />}>
          <PlusIcon />
          {label}
        </P.Trigger>
      </div>
      <P.Portal container={container}>
        <P.Positioner sideOffset={6} align="start" className="z-50">
          <P.Popup className="ui-popup w-64 p-1.5">
            <P.Input data-size={resolvedSize} aria-label={searchLabel} placeholder={searchLabel} className="ui-input mb-1" />
            <P.Empty className="text-muted-foreground p-3 text-sm">{emptyLabel}</P.Empty>
            <P.List className="max-h-64 overflow-auto">
              {(item: string) => (
                <P.Item key={item} value={item} disabled={options.find((option) => option.value === item)?.disabled} className="ui-menu-item">
                  <P.ItemIndicator>
                    <CheckIcon className="size-4" />
                  </P.ItemIndicator>
                  {text(item)}
                </P.Item>
              )}
            </P.List>
          </P.Popup>
        </P.Positioner>
      </P.Portal>
    </P.Root>
  );
}

type TagInputProps = {
  size?: ControlSize;
  value: readonly string[];
  onValueChange: (value: string[]) => void;
  label: string;
  placeholder: string;
  removeLabel: string;
  maxTags: number;
  disabled: boolean;
};
// 标签是稳定字符串列表，回车提交；中文IME合成中的Enter不创建半成品标签。
export function TagInput({ value, onValueChange, label, placeholder, removeLabel, maxTags, disabled, size }: TagInputProps): ReactNode {
  const resolvedSize = useControlSize(size);
  const [draft, setDraft] = useState<string>('');
  const reduced: boolean = useReducedMotionPreference();
  function add(): void {
    const next: string = draft.trim();
    if (next && !value.includes(next) && value.length < maxTags) {
      onValueChange([...value, next]);
      setDraft('');
    }
  }
  return (
    <div data-size={resolvedSize} className="ui-tag-input">
      <AnimatePresence initial={false}>
        {value.map((tag) => (
          <m.span layout key={tag} className="ui-chip" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={reduced ? INSTANT : springs.snappy}>
            {tag}
            <button type="button" disabled={disabled} aria-label={`${removeLabel} ${tag}`} onClick={() => onValueChange(value.filter((item) => item !== tag))}>
              <XIcon />
            </button>
          </m.span>
        ))}
      </AnimatePresence>
      <input
        aria-label={label}
        placeholder={placeholder}
        value={draft}
        disabled={disabled || value.length >= maxTags}
        onChange={(event) => setDraft(event.target.value)}
        onBlur={add}
        onKeyDown={(event) => {
          if (event.nativeEvent.isComposing) return;
          if (event.key === 'Enter' || event.key === ',') {
            event.preventDefault();
            add();
          }
          if (event.key === 'Backspace' && draft === '' && value.length > 0) onValueChange(value.slice(0, -1));
        }}
      />
    </div>
  );
}
