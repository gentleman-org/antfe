'use client';

import { Toast } from '@base-ui/react/toast';
import type { ReactNode } from 'react';

export type NotificationData = { severity: 'info' | 'success' | 'error' | 'warning' };
export const notificationManager = Toast.createToastManager<NotificationData>();
type NotificationOptions = { id?: string; timeout?: number; description?: ReactNode; action?: { label: string; onClick: () => void } };

// 所有通知共用选项转换，确保不同严重级别的操作按钮和同 ID 更新遵循相同规则。
function addNotification(title: ReactNode, options: NotificationOptions | undefined, severity: NotificationData['severity']): string {
  return notificationManager.add({
    title,
    id: options?.id,
    timeout: options?.timeout,
    description: options?.description,
    data: { severity },
    priority: severity === 'error' ? 'high' : 'low',
    actionProps: options?.action ? { children: options.action.label, onClick: options.action.onClick } : undefined,
  });
}

// 全站只有一个 Base UI manager；同 ID upsert、暂停计时和关闭均由它管理。
function show(title: ReactNode, options?: NotificationOptions): string {
  return addNotification(title, options, 'info');
}

export const notify = Object.assign(show, {
  success: (title: ReactNode, options?: NotificationOptions): string => addNotification(title, options, 'success'),
  error: (title: ReactNode, options?: NotificationOptions): string => addNotification(title, options, 'error'),
  warning: (title: ReactNode, options?: NotificationOptions): string => addNotification(title, options, 'warning'),
  dismiss: (id?: string): void => notificationManager.close(id),
});
