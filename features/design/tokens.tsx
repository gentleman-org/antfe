import type { ReactNode } from 'react';

const swatches = [
  { zh: '主操作', en: 'Primary action', token: '--primary', color: 'bg-primary' },
  { zh: '选中状态', en: 'Selection', token: '--selection', color: 'bg-(--selection)' },
  { zh: '页面背景', en: 'Page background', token: '--background', color: 'bg-background' },
  { zh: '浮层背景', en: 'Overlay surface', token: '--surface-raised', color: 'bg-(--surface-raised)' },
  { zh: '石墨表面', en: 'Graphite surface', token: '--surface', color: 'bg-(--surface)' },
  { zh: '次要文字', en: 'Secondary ink', token: '--text-secondary', color: 'bg-(--text-secondary)' },
  { zh: '暖灰', en: 'Taupe', token: '--taupe', color: 'bg-(--taupe)' },
  { zh: '板岩', en: 'Slate', token: '--slate', color: 'bg-(--slate)' },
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
