'use client';

import type { ComponentProps, ReactNode } from 'react';
import { CopyIcon } from 'lucide-react';
import { ActionButton, type ActionLabels } from './action-button';

type CopyButtonProps = Omit<ComponentProps<typeof ActionButton>, 'action' | 'labels'> & { value: string; labels: ActionLabels; onCopied?: () => void };

// 浏览器拒绝Clipboard权限时让Promise失败，ActionButton会显示真实错误与重试状态。
export function CopyButton({ value, labels, onCopied, ...props }: CopyButtonProps): ReactNode {
  async function copy(): Promise<void> {
    if (!navigator.clipboard) throw new DOMException('当前浏览器未提供Clipboard API', 'NotSupportedError');
    await navigator.clipboard.writeText(value);
    onCopied?.();
  }
  // 被复制内容变化后重建任务状态，避免新代码仍显示上一次的“已复制”。
  return <ActionButton key={value} {...props} labels={labels} action={copy} idleIcon={<CopyIcon aria-hidden="true" />} />;
}
