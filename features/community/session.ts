'use client';

import { useEffect, useSyncExternalStore } from 'react';
import { CommunityError, request, type Account } from './api';

const KEY = 'antfe.community.jwt';
const EVENT = 'antfe-session';
const DAY = 86_400_000;
let busy: Promise<void> | undefined;
let offset = 0;

export type Session = { accessToken: string; user: Account; expiresAt: number; serverTime: number; returnTo?: string };

export function getToken(): string | null {
  return window.localStorage.getItem(KEY);
}

export function saveToken(token: string | null) {
  if (token) window.localStorage.setItem(KEY, token);
  else window.localStorage.removeItem(KEY);
  window.dispatchEvent(new Event(EVENT));
}

function listen(update: () => void) {
  window.addEventListener('storage', update);
  window.addEventListener(EVENT, update);
  return () => {
    window.removeEventListener('storage', update);
    window.removeEventListener(EVENT, update);
  };
}

function expiry(token: string): number {
  try {
    const data = JSON.parse(atob(token.split('.')[1].replaceAll('-', '+').replaceAll('_', '/'))) as { exp: number };
    return data.exp * 1000;
  } catch {
    return 0;
  }
}

export function useSession() {
  const token = useSyncExternalStore(listen, getToken, () => null);
  return { token };
}

export function useSessionRenewal() {
  useEffect(() => {
    async function refresh() {
      const token = getToken();
      if (busy || !token) return;
      busy = (async () => {
        try {
          const status = await request<Omit<Session, 'accessToken'>>('/auth/session', { token });
          offset = status.serverTime - Date.now();
          const remaining = expiry(token) - (Date.now() + offset);
          if (remaining >= 20 * DAY) return;
          const result = await request<Session>('/auth/session/renew', { method: 'POST', token });
          if (getToken() === token && result.expiresAt > expiry(token)) saveToken(result.accessToken);
        } catch (error) {
          if (error instanceof CommunityError && error.status === 401 && getToken() === token) saveToken(null);
        }
      })().finally(() => {
        busy = undefined;
      });
      await busy;
    }
    function visible() {
      if (!document.hidden) void refresh();
    }
    document.addEventListener('visibilitychange', visible);
    window.addEventListener('online', visible);
    const timer = window.setInterval(visible, 60 * 60 * 1000);
    void refresh();
    return () => {
      document.removeEventListener('visibilitychange', visible);
      window.removeEventListener('online', visible);
      window.clearInterval(timer);
    };
  }, []);
}
