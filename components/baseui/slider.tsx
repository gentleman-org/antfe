'use client';

import type { ComponentProps, ReactNode } from 'react';
import { Slider as Primitive } from '@base-ui/react/slider';
import { mergeClassName } from '~/lib/ui/class-name';
import { useControlSize, type ControlSize } from '~/lib/ui/control-size';

type SliderProps = Omit<ComponentProps<typeof Primitive.Root>, 'value' | 'onValueChange'> & {
  value: number[];
  size?: ControlSize;
  onValueChange?: (value: number[], details: Primitive.Root.ChangeEventDetails) => void;
};
export function Slider({ className, value, onValueChange, size, ...props }: SliderProps): ReactNode {
  const resolvedSize = useControlSize(size);
  return (
    <Primitive.Root
      data-slot="slider"
      data-size={resolvedSize}
      value={value}
      onValueChange={(next, details) => onValueChange?.(typeof next === 'number' ? [next] : [...next], details)}
      className={mergeClassName('w-full', className)}
      {...props}>
      <Primitive.Control className="ui-slider-control relative flex w-full touch-none items-center select-none">
        <Primitive.Track className="bg-input relative h-1.5 w-full rounded-full">
          <Primitive.Indicator data-slot="slider-range" className="bg-primary absolute h-full rounded-full" />
        </Primitive.Track>
        {value.map((_, index) => (
          <Primitive.Thumb key={index} index={index} data-slot="slider-thumb" className="ui-slider-thumb" aria-label={props['aria-label']} />
        ))}
      </Primitive.Control>
    </Primitive.Root>
  );
}
