'use client';

import type { ComponentProps, ReactNode } from 'react';
import { Input as Primitive } from '@base-ui/react/input';
import { mergeClassName } from '~/lib/ui/class-name';
import { useControlSize, type ControlSize } from '~/lib/ui/control-size';

type InputProps = Omit<ComponentProps<typeof Primitive>, 'size'> & { size?: ControlSize; appearance?: 'field' | 'plain' };
// 文件和标题输入复用原生行为；普通字段使用统一边界和焦点。
export function Input({ className, appearance, size, ...props }: InputProps): ReactNode {
  const resolvedSize = useControlSize(size);
  return (
    <Primitive
      data-slot={appearance === 'plain' ? 'plain-input' : 'input'}
      data-size={resolvedSize}
      className={mergeClassName(appearance === 'plain' ? 'min-w-0 bg-transparent outline-none' : 'ui-input', className)}
      {...props}
    />
  );
}
