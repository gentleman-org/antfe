'use client';

import { useContext, useSyncExternalStore } from 'react';
import { MotionPreferenceContext } from '~/lib/ui/motion-policy';

const QUERY: string = '(prefers-reduced-motion: reduce)';

// 和 use-mobile 一样订阅浏览器偏好，用户在页面打开期间切换设置也能立即生效。
function subscribe(onChange: () => void): () => void {
  const query: MediaQueryList = window.matchMedia(QUERY);
  query.addEventListener('change', onChange);
  return () => query.removeEventListener('change', onChange);
}

function snapshot(): boolean {
  return window.matchMedia(QUERY).matches;
}

function serverSnapshot(): boolean {
  return true;
}

export function useReducedMotionPreference(): boolean {
  const system: boolean = useSyncExternalStore(subscribe, snapshot, serverSnapshot);
  const preference = useContext(MotionPreferenceContext);
  return system || preference === 'reduced' || preference === 'none';
}
