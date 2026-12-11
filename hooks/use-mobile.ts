import { useSyncExternalStore } from 'react';

const QUERY = '(max-width: 767px)';
function subscribe(onChange: () => void): () => void {
  const query = window.matchMedia(QUERY);
  query.addEventListener('change', onChange);
  return () => query.removeEventListener('change', onChange);
}
function snapshot(): boolean {
  return window.matchMedia(QUERY).matches;
}
function serverSnapshot(): boolean {
  return false;
}
// 浏览器媒体查询作为外部 store，SSR 首屏无需同步 setState。
export function useIsMobile(): boolean {
  return useSyncExternalStore(subscribe, snapshot, serverSnapshot);
}
