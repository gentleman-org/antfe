import type { ReactNode } from 'react';

const swatches = [
  { zh: '主操作', en: 'Primary action', token: '--primary', color: 'bg-primary' },
  { zh: '选中状态', en: 'Selection', token: '--selection', color: 'bg-(--selection)' },
  { zh: '页面背景', en: 'Page background', token: '--background', color: 'bg-background' },
  { zh: '浮层背景', en: 'Overlay surface', token: '--surface-raised', color: 'bg-(--surface-raised)' },
  { zh: '成功', en: 'Success', token: '--success', color: 'bg-(--success)' },
  { zh: '警告', en: 'Warning', token: '--warning', color: 'bg-(--warning)' },
  { zh: '危险', en: 'Danger', token: '--destructive', color: 'bg-destructive' },
  { zh: '品牌渐变', en: 'Brand gradient', token: '--gradient-accent', color: 'bg-(image:--gradient-accent)' },
] as const;

export function DesignTokens({ zh }: { zh: boolean }): ReactNode {
  return (
    <ul className="design-token-list">
      {swatches.map(({ zh: chinese, en, token, color }) => (
        <li key={token}>
          <div className={`${color} design-swatch`} />
          <strong>{zh ? chinese : en}</strong>
          <code>{token}</code>
        </li>
      ))}
    </ul>
  );
}
