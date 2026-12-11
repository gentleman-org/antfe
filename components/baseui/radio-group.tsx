'use client';

import type { ComponentProps, ReactNode } from 'react';
import { RadioGroup as Group } from '@base-ui/react/radio-group';
import { Radio } from '@base-ui/react/radio';
import { mergeClassName } from '~/lib/ui/class-name';
import { ControlSizeProvider, useControlSize, type ControlSize } from '~/lib/ui/control-size';

export function RadioGroup({ className, size, ...props }: Group.Props<string> & { size?: ControlSize }): ReactNode {
  const resolvedSize = useControlSize(size);
  return (
    <ControlSizeProvider value={resolvedSize}>
      <Group data-slot="radio-group" className={mergeClassName('grid gap-3', className)} {...props} />
    </ControlSizeProvider>
  );
}
// 单选键盘和表单行为由原语维护，指示点只负责视觉状态。
export function RadioGroupItem({ className, size, ...props }: ComponentProps<typeof Radio.Root> & { size?: ControlSize }): ReactNode {
  const resolvedSize = useControlSize(size);
  return (
    <Radio.Root data-size={resolvedSize} data-slot="radio-group-item" className={mergeClassName('ui-radio', className)} {...props}>
      <Radio.Indicator className="bg-primary size-2 rounded-full" />
    </Radio.Root>
  );
}
