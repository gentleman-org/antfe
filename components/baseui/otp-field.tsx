'use client';

import { OTPField as P } from '@base-ui/react/otp-field';
import { useId, type ComponentProps, type ReactNode } from 'react';
import { useControlSize, type ControlSize } from '~/lib/ui/control-size';

// 每位是真实 input，粘贴、自动填充、删除和表单值由 Base UI 管理。
export function OTPField({ length, label, id, size, ...props }: ComponentProps<typeof P.Root> & { label: string; size?: ControlSize }): ReactNode {
  const resolvedSize = useControlSize(size);
  const generatedId: string = useId();
  const inputId: string = id ?? generatedId;
  return (
    <div className="w-full min-w-0">
      <label className="sr-only" htmlFor={inputId}>
        {label}
      </label>
      <P.Root id={inputId} length={length} className="flex w-full max-w-full justify-center gap-2" {...props}>
        {Array.from({ length }, (_, index) => (
          <P.Input
            key={index}
            data-size={resolvedSize}
            data-slot="otp-input"
            className="ui-input max-w-(--control-height) flex-1 px-0 text-center text-sm tabular-nums"
            aria-label={index === 0 ? undefined : `${label} ${index + 1}`}
          />
        ))}
      </P.Root>
    </div>
  );
}
