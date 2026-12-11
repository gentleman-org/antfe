'use client';

import type { ComponentProps, ReactElement } from 'react';
import { cn } from '~/lib/utils';
import { useControlSize, type ControlSize } from '~/lib/ui/control-size';

// 文件夹和活动配置保留浏览器原生选择行为，共享 NCUHOME 输入尺寸与焦点外观。
export function NativeSelect({ className, size, ...props }: Omit<ComponentProps<'select'>, 'size'> & { size?: ControlSize }): ReactElement {
  const resolvedSize = useControlSize(size);
  return <select data-slot="native-select" data-size={resolvedSize} className={cn('ui-input disabled:opacity-45', className)} {...props} />;
}
