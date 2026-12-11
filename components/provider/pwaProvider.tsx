'use client';

import { useEffect, type ReactNode } from 'react';

export function PWAProvider({ children }: { children: ReactNode }) {
  useEffect(() => {
    if (process.env.NODE_ENV !== 'production' || !('serviceWorker' in navigator)) return;
    navigator.serviceWorker.register('/serwist/sw.js', { scope: '/' }).catch((error: unknown) => {
      console.warn('AntFE offline cache registration failed', error);
    });
  }, []);
  return children;
}
