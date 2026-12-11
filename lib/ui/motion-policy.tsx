'use client';

import { createContext, type ReactNode } from 'react';
import { LazyMotion, MotionConfig } from 'motion/react';

export type MotionPreference = 'system' | 'full' | 'reduced' | 'none';
export const MotionPreferenceContext = createContext<MotionPreference>('system');
const loadMotionFeatures = () => import('~/components/motion/features').then((module) => module.default);

// Motion 和组件自定义动效共享偏好，系统 reduced 仍由全局策略强制执行。
export function MotionPolicy({ preference, children }: { preference: MotionPreference; children: ReactNode }): ReactNode {
  return (
    <MotionPreferenceContext value={preference}>
      <MotionConfig reducedMotion={preference === 'none' || preference === 'reduced' ? 'always' : 'user'}>
        <LazyMotion features={loadMotionFeatures} strict>
          {children}
        </LazyMotion>
      </MotionConfig>
    </MotionPreferenceContext>
  );
}
