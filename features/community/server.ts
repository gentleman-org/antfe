import { request } from './api';

export function publicRequest<T>(path: string): Promise<T> {
  const base = process.env.COMMUNITY_API_ORIGIN;
  return base ? request<T>(path, {}, base.replace(/\/$/, '')) : Promise.reject(new Error('Community API is not configured'));
}
