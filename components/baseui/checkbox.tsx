'use client';

import type { ComponentProps, ReactNode } from 'react';
import { Checkbox as Primitive } from '@base-ui/react/checkbox';
import { CheckIcon, MinusIcon } from 'lucide-react';
import { mergeClassName } from '~/lib/ui/class-name';
import { useControlSize, type ControlSize } from '~/lib/ui/control-size';

export function Checkbox({ className, size, ...props }: ComponentProps<typeof Primitive.Root> & { size?: ControlSize }): ReactNode {
  const resolvedSize = useControlSize(size);
  return (
    <Primitive.Root data-size={resolvedSize} data-slot="checkbox" className={mergeClassName('ui-checkbox', className)} {...props}>
      <Primitive.Indicator
        className="grid place-items-center"
        render={(attributes, state) => <span {...attributes}>{state.indeterminate ? <MinusIcon className="size-3" /> : <CheckIcon className="ui-checkmark size-3" />}</span>}
      />
    </Primitive.Root>
  );
}
