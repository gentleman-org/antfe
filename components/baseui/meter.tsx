'use client';

import { Meter as P } from '@base-ui/react/meter';
import type { ComponentProps, ReactNode } from 'react';

export function Meter({ label, ...props }: ComponentProps<typeof P.Root> & { label: string }): ReactNode {
  return (
    <P.Root className="grid w-full gap-3" {...props}>
      <div className="flex justify-between text-sm">
        <P.Label>{label}</P.Label>
        <P.Value />
      </div>
      <P.Track className="bg-input h-2 overflow-hidden rounded-full">
        <P.Indicator className="bg-primary h-full rounded-full transition-[width] duration-300" />
      </P.Track>
    </P.Root>
  );
}
