'use client';
import { useRender } from '@base-ui/react/use-render';
import type { ReactElement } from 'react';
import { cn } from '~/lib/utils';
// 结构语义通过 render 组合保留，不额外创建嵌套面板。
export function Surface({ render, ref, className, ...props }: useRender.ComponentProps<'div'>): ReactElement {
  return useRender({ defaultTagName: 'div', render, ref, props: { ...props, 'data-slot': 'surface', className: cn('ui-surface', className) } });
}
