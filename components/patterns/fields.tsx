'use client';

import { useRef, useState, type ComponentProps, type ReactNode } from 'react';
import { EyeIcon, EyeOffIcon, SearchIcon, XIcon } from 'lucide-react';
import { Input } from '~/components/baseui/input';
import { Button } from '~/components/baseui/button';
import { NumberField as Numeric } from '@base-ui/react/number-field';
import { AnimatedLabel } from '../effects/animated-label';
import { useControlSize, type ControlSize } from '~/lib/ui/control-size';

type PasswordFieldProps = Omit<ComponentProps<typeof Input>, 'type'> & { showLabel: string; hideLabel: string };

// 显隐按钮不提交表单；输入的选区在切换后恢复，支持长密码和粘贴。
export function PasswordField({ showLabel, hideLabel, size, ...props }: PasswordFieldProps): ReactNode {
  const resolvedSize = useControlSize(size);
  const [visible, setVisible] = useState<boolean>(false);
  const input = useRef<HTMLInputElement>(null);
  function toggle(): void {
    const start: number | null = input.current?.selectionStart ?? null;
    const end: number | null = input.current?.selectionEnd ?? null;
    setVisible((value) => !value);
    requestAnimationFrame(() => {
      input.current?.focus();
      if (start !== null && end !== null) input.current?.setSelectionRange(start, end);
    });
  }
  return (
    <div className="ui-input-wrap">
      <Input {...props} size={resolvedSize} ref={input} type={visible ? 'text' : 'password'} />
      <Button
        className="ui-input-end"
        type="button"
        variant="ghost"
        icon
        size={resolvedSize}
        disabled={props.disabled}
        aria-label={visible ? hideLabel : showLabel}
        aria-pressed={visible}
        onClick={toggle}>
        <AnimatedLabel state={String(visible)}>{visible ? <EyeOffIcon /> : <EyeIcon />}</AnimatedLabel>
      </Button>
    </div>
  );
}

type SearchFieldProps = Omit<ComponentProps<typeof Input>, 'type' | 'value' | 'onChange'> & {
  value: string;
  onValueChange: (value: string) => void;
  clearLabel: string;
};

export function SearchField({ value, onValueChange, clearLabel, size, ...props }: SearchFieldProps): ReactNode {
  const resolvedSize = useControlSize(size);
  const input = useRef<HTMLInputElement>(null);
  return (
    <div className="ui-search-wrap">
      <SearchIcon aria-hidden="true" />
      <Input
        {...props}
        size={resolvedSize}
        ref={input}
        type="text"
        inputMode="search"
        enterKeyHint="search"
        value={value}
        onChange={(event) => onValueChange(event.target.value)}
      />
      {value && (
        <Button
          type="button"
          variant="ghost"
          icon
          size={resolvedSize}
          className="ui-input-end"
          aria-label={clearLabel}
          onClick={() => {
            onValueChange('');
            input.current?.focus();
          }}>
          <XIcon />
        </Button>
      )}
    </div>
  );
}

type NumberFieldProps = {
  size?: ControlSize;
  value: number;
  min: number;
  max: number;
  step: number;
  onValueChange: (value: number) => void;
  label: string;
  decreaseLabel: string;
  increaseLabel: string;
  disabled: boolean;
};

export function NumberField({ value, min, max, step, onValueChange, label, decreaseLabel, increaseLabel, disabled, size }: NumberFieldProps): ReactNode {
  const resolvedSize = useControlSize(size);
  return (
    <Numeric.Root
      value={value}
      min={min}
      max={max}
      step={step}
      disabled={disabled}
      onValueChange={(next) => {
        if (next !== null) onValueChange(next);
      }}>
      <Numeric.Group data-size={resolvedSize} className="ui-number-field">
        <Numeric.Decrement aria-label={decreaseLabel} className="ui-trigger ui-number-step">
          −
        </Numeric.Decrement>
        <Numeric.Input aria-label={label} />
        <Numeric.Increment aria-label={increaseLabel} className="ui-trigger ui-number-step">
          +
        </Numeric.Increment>
      </Numeric.Group>
    </Numeric.Root>
  );
}

type InlineEditProps = { value: string; onValueChange: (value: string) => void; label: string; maxLength: number; disabled: boolean };

export function InlineEdit({ value, onValueChange, label, maxLength, disabled }: InlineEditProps): ReactNode {
  const [editing, setEditing] = useState<boolean>(false);
  const [draft, setDraft] = useState<string>(value);
  const finished = useRef<boolean>(false);
  const trigger = useRef<HTMLButtonElement>(null);
  function commit(): void {
    if (finished.current) return;
    finished.current = true;
    const next: string = draft.trim();
    if (next) onValueChange(next);
    setEditing(false);
  }
  return editing ? (
    <Input
      autoFocus
      aria-label={label}
      value={draft}
      maxLength={maxLength}
      onChange={(event) => setDraft(event.target.value)}
      onBlur={commit}
      onKeyDown={(event) => {
        if (event.nativeEvent.isComposing) return;
        if (event.key === 'Enter') {
          event.preventDefault();
          commit();
          requestAnimationFrame(() => trigger.current?.focus());
        }
        if (event.key === 'Escape') {
          event.preventDefault();
          finished.current = true;
          setDraft(value);
          setEditing(false);
          requestAnimationFrame(() => trigger.current?.focus());
        }
      }}
    />
  ) : (
    <Button
      ref={trigger}
      type="button"
      variant="ghost"
      disabled={disabled}
      aria-label={label}
      className="justify-start"
      onClick={() => {
        finished.current = false;
        setDraft(value);
        setEditing(true);
      }}>
      {value}
    </Button>
  );
}
