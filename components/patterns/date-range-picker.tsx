'use client';

import { useState, type ReactNode } from 'react';
import { CalendarIcon } from 'lucide-react';
import { Button } from '~/components/baseui/button';
import { Input } from '~/components/baseui/input';
import { Popover, PopoverContent, PopoverTrigger } from '~/components/baseui/popover';
import { useControlSize, type ControlSize } from '~/lib/ui/control-size';

export type DateRangeValue = { from: Date; to: Date };
type DateRangePickerProps = {
  size?: ControlSize;
  value: DateRangeValue | undefined;
  onValueChange: (value: DateRangeValue) => void;
  label: string;
  applyLabel: string;
  cancelLabel: string;
  locale: 'zh-CN' | 'en';
  min: Date | undefined;
  max: Date | undefined;
  disabled: boolean;
};
type DateDraft = { from: string; to: string };

function inputDate(date: Date | undefined): string {
  if (!date) return '';
  const year: string = String(date.getFullYear()).padStart(4, '0');
  const month: string = String(date.getMonth() + 1).padStart(2, '0');
  const day: string = String(date.getDate()).padStart(2, '0');
  return [year, month, day].join('-');
}

function valueDate(value: string): Date {
  return new Date(value + 'T00:00:00');
}

export function DateRangePicker({ value, onValueChange, label, applyLabel, cancelLabel, locale, min, max, disabled, size }: DateRangePickerProps): ReactNode {
  const resolvedSize = useControlSize(size);
  const [open, setOpen] = useState<boolean>(false);
  const [draft, setDraft] = useState<DateDraft>({ from: '', to: '' });
  const formatter: Intl.DateTimeFormat = new Intl.DateTimeFormat(locale, { month: 'short', day: 'numeric' });
  const text: string = value ? [formatter.format(value.from), formatter.format(value.to)].join(' – ') : label;
  const from: Date = valueDate(draft.from);
  const to: Date = valueDate(draft.to);
  const valid: boolean = from <= to && (!min || from >= valueDate(inputDate(min))) && (!max || to <= valueDate(inputDate(max)));

  return (
    <Popover
      open={open}
      onOpenChange={(next) => {
        if (next) setDraft({ from: inputDate(value?.from), to: inputDate(value?.to) });
        setOpen(next);
      }}>
      <PopoverTrigger render={<Button size={resolvedSize} type="button" variant="outline" disabled={disabled} aria-label={label} />}>
        <CalendarIcon />
        {text}
      </PopoverTrigger>
      <PopoverContent className="ui-date-panel" align="start">
        <div className="grid gap-2">
          <label className="grid gap-1 text-xs">
            {locale === 'zh-CN' ? '开始日期' : 'Start date'}
            <Input
              type="date"
              size={resolvedSize}
              value={draft.from}
              min={inputDate(min)}
              max={inputDate(max)}
              onChange={(event) => setDraft({ ...draft, from: event.currentTarget.value })}
            />
          </label>
          <label className="grid gap-1 text-xs">
            {locale === 'zh-CN' ? '结束日期' : 'End date'}
            <Input
              type="date"
              size={resolvedSize}
              value={draft.to}
              min={draft.from || inputDate(min)}
              max={inputDate(max)}
              onChange={(event) => setDraft({ ...draft, to: event.currentTarget.value })}
            />
          </label>
        </div>
        <div className="ui-date-footer">
          <Button type="button" variant="ghost" size="small" onClick={() => setOpen(false)}>
            {cancelLabel}
          </Button>
          <Button
            type="button"
            size="small"
            disabled={!valid}
            onClick={() => {
              if (!valid) return;
              onValueChange({ from, to });
              setOpen(false);
            }}>
            {applyLabel}
          </Button>
        </div>
      </PopoverContent>
    </Popover>
  );
}

type DatePickerProps = {
  size?: ControlSize;
  value: Date | undefined;
  onValueChange: (value: Date | undefined) => void;
  label: string;
  disabled: boolean;
};

export function DatePicker({ value, onValueChange, label, disabled, size }: DatePickerProps): ReactNode {
  return (
    <Input
      type="date"
      aria-label={label}
      className="w-auto"
      value={inputDate(value)}
      disabled={disabled}
      size={size}
      onChange={(event) => onValueChange(event.currentTarget.value ? valueDate(event.currentTarget.value) : undefined)}
    />
  );
}
