'use client';

import * as React from 'react';

import { cn } from '~/lib/utils';
import { useControlSize, type ControlSize } from '~/lib/ui/control-size';

function Textarea({ className, size, ...props }: React.ComponentProps<'textarea'> & { size?: ControlSize }): React.ReactNode {
  const resolvedSize = useControlSize(size);
  return (
    <textarea
      data-slot="textarea"
      data-size={resolvedSize}
      className={cn('ui-input flex field-sizing-content w-full disabled:cursor-not-allowed disabled:opacity-45', className)}
      {...props}
    />
  );
}

export { Textarea };
