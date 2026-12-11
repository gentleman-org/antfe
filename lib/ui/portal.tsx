'use client';

import { createContext, useContext, type RefObject } from 'react';

// 展示页强调色预览与 Portal 同域；明暗统一跟随根文档主题。
export const UIPortalContext = createContext<RefObject<HTMLElement | null> | undefined>(undefined);

export function usePortalContainer(): RefObject<HTMLElement | null> | undefined {
  return useContext(UIPortalContext);
}
