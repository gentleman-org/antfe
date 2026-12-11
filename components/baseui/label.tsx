import type { ComponentProps, ReactNode } from 'react';
import { cn } from '~/lib/utils';
// 独立标签保持原生 htmlFor；Field 内部用 FieldLabel 自动关联。
export function Label({ className, ...props }: ComponentProps<'label'>): ReactNode {
  return <label data-slot="label" className={cn('text-sm font-medium', className)} {...props} />;
}
