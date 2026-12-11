'use client';

import type { ComponentProps, ReactNode } from 'react';
import { Switch as Primitive } from '@base-ui/react/switch';
import { mergeClassName } from '~/lib/ui/class-name';
import { useControlSize, type ControlSize } from '~/lib/ui/control-size';

type SwitchProps = ComponentProps<typeof Primitive.Root> & { size?: ControlSize };
export function Switch({ className, size, ...props }: SwitchProps): ReactNode {
  const resolvedSize = useControlSize(size);
  return (
    <Primitive.Root data-slot="switch" data-size={resolvedSize} className={mergeClassName('ui-switch', className)} {...props}>
      <Primitive.Thumb data-slot="switch-thumb" className="ui-switch-thumb" />
    </Primitive.Root>
  );
}
