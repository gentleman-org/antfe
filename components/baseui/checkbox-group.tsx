'use client';

import type { ComponentProps, ReactNode } from 'react';
import { CheckboxGroup as Primitive } from '@base-ui/react/checkbox-group';
import { ControlSizeProvider, useControlSize, type ControlSize } from '~/lib/ui/control-size';

// 分组尺寸传给子项，选中列表与表单行为仍由 Base UI 维护。
export function CheckboxGroup({ size, ...props }: ComponentProps<typeof Primitive> & { size?: ControlSize }): ReactNode {
  const resolvedSize = useControlSize(size);
  return (
    <ControlSizeProvider value={resolvedSize}>
      <Primitive {...props} />
    </ControlSizeProvider>
  );
}
