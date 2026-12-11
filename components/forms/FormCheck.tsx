'use client';

import type { ReactNode } from 'react';
import { Checkbox } from '~/components/baseui/checkbox';
import { Label } from '~/components/baseui/label';

type FormCheckProps = {
  id: string;
  label: ReactNode;
  checked: boolean;
  disabled: boolean;
  onChange: (checked: boolean) => void;
  className?: string;
};

// 复用 Base UI 的键盘和 checked 协议，各页面共享勾选框样式。
export function FormCheck({ id, label, checked, disabled, onChange, className }: FormCheckProps): ReactNode {
  return (
    <Label htmlFor={id} className={className}>
      <Checkbox id={id} checked={checked} disabled={disabled} onCheckedChange={(value) => onChange(value === true)} />
      {label}
    </Label>
  );
}
