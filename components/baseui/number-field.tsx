'use client';

import { NumberField as P } from '@base-ui/react/number-field';
import type { ComponentProps, ReactNode } from 'react';
import { MinusIcon, PlusIcon } from 'lucide-react';
import { useControlSize, type ControlSize } from '~/lib/ui/control-size';

// 原语处理格式化、步进、边界和键盘，数值变化由调用方消费。
export function NumberInput({ label, size, ...props }: ComponentProps<typeof P.Root> & { label: string; size?: ControlSize }): ReactNode {
  const resolvedSize = useControlSize(size);
  return (
    <P.Root {...props}>
      <P.Group data-slot="number-input" data-size={resolvedSize} className="ui-number-field">
        <P.Decrement aria-label={`${label} −`} className="ui-trigger ui-number-step hover:bg-accent">
          <MinusIcon className="size-4" />
        </P.Decrement>
        <P.Input aria-label={label} className="w-16 bg-transparent text-center text-(length:--control-font) outline-none" />
        <P.Increment aria-label={`${label} +`} className="ui-trigger ui-number-step hover:bg-accent">
          <PlusIcon className="size-4" />
        </P.Increment>
      </P.Group>
    </P.Root>
  );
}
