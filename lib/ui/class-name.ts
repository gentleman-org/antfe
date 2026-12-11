import { cn } from '~/lib/utils';

// 保留 Base UI 的 state callback，调用者可以按原语状态追加 Tailwind 类。
export function mergeClassName(base: string, value: string | undefined): string;
export function mergeClassName<State>(base: string, value: string | ((state: State) => string | undefined) | undefined): string | ((state: State) => string);
export function mergeClassName<State>(base: string, value: string | ((state: State) => string | undefined) | undefined): string | ((state: State) => string) {
  return typeof value === 'function' ? (state: State): string => cn(base, value(state)) : cn(base, value);
}
