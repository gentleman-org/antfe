'use client';

import { createContext, useContext } from 'react';

// 单行控件共享28/34/40px三档尺寸；组合组件和预览区域可统一指定尺寸。
export type ControlSize = 'small' | 'default' | 'large';
const ControlSizeContext = createContext<ControlSize>('default');
export const ControlSizeProvider = ControlSizeContext.Provider;

// 显式属性优先于组合上下文，未指定时统一使用 default。
export function useControlSize(size: ControlSize | undefined): ControlSize {
  const inherited: ControlSize = useContext(ControlSizeContext);
  return size ?? inherited;
}
