'use client';

import { useRef, useState, type ReactNode } from 'react';
import dynamic from 'next/dynamic';
import { CodeIcon, EyeIcon, RotateCcwIcon, CheckIcon } from 'lucide-react';
import { Button } from '~/components/baseui/button';
import { CopyButton } from '~/components/effects/copy-button';
import { FormExample } from './examples-forms';
import { ContentExample } from './examples-content';
import { OverlayExample } from './examples-overlays';
import { NavigationExample } from './examples-navigation';
import type { ControlSize } from '~/lib/ui/control-size';
import { BASE_COMPONENTS } from './catalog';
import type { ComponentId } from './catalog';

const DataTableExample = dynamic(() => import('./examples-data-table').then((module) => module.DataTableExample));

function Example({ id, category, zh }: { id: ComponentId; category: string; zh: boolean }): ReactNode {
  if (id === 'data-table') return <DataTableExample zh={zh} />;
  if (category === 'forms') return <FormExample id={id} />;
  if (category === 'overlays') return <OverlayExample id={id} />;
  if (category === 'navigation') return <NavigationExample id={id} />;
  return <ContentExample id={id} zh={zh} />;
}

type PreviewProps = { selected: (typeof BASE_COMPONENTS)[number]; size: ControlSize; zh: boolean };

export function Preview({ selected, size, zh }: PreviewProps): ReactNode {
  const [replay, setReplay] = useState<number>(0);
  const [tab, setTab] = useState<'preview' | 'code'>('preview');
  const [source, setSource] = useState<string>('');
  const example = useRef<HTMLDivElement>(null);
  // 读取真实渲染结果，确保代码与当前选择值、组件规格一致。
  function showCode(): void {
    setSource((example.current?.innerHTML ?? '').replaceAll('><', '>\n<'));
    setTab('code');
  }
  return (
    <section className="design-preview-panel" aria-label={zh ? '组件预览' : 'Component preview'}>
      <div className="design-preview-toolbar">
        <div className="design-preview-tabs" role="tablist" aria-label={zh ? '预览模式' : 'Preview mode'}>
          <button
            id="design-preview-tab"
            type="button"
            role="tab"
            aria-selected={tab === 'preview'}
            aria-controls="design-live-preview"
            tabIndex={tab === 'preview' ? 0 : -1}
            onClick={() => setTab('preview')}
            onKeyDown={(event) => {
              if (event.key === 'ArrowRight') {
                showCode();
                document.getElementById('design-code-tab')?.focus();
              }
            }}>
            <EyeIcon />
            {zh ? '预览' : 'Preview'}
          </button>
          <button
            id="design-code-tab"
            type="button"
            role="tab"
            aria-selected={tab === 'code'}
            aria-controls="design-code-panel"
            tabIndex={tab === 'code' ? 0 : -1}
            onClick={showCode}
            onKeyDown={(event) => {
              if (event.key === 'ArrowLeft') {
                setTab('preview');
                document.getElementById('design-preview-tab')?.focus();
              }
            }}>
            <CodeIcon />
            {zh ? '代码' : 'Code'}
          </button>
        </div>
        <div className="design-preview-tools">
          <span>HTML</span>
          <Button icon size="small" variant="ghost" aria-label={zh ? '重播' : 'Reset preview'} onClick={() => setReplay((value) => value + 1)}>
            <RotateCcwIcon />
          </Button>
        </div>
      </div>
      <div
        id="design-live-preview"
        role="tabpanel"
        aria-labelledby="design-preview-tab"
        hidden={tab !== 'preview'}
        className="design-preview"
        data-component={selected.name.replaceAll(' ', '')}
        data-component-id={selected.id}>
        <div ref={example} key={replay} className="design-example-inner">
          <Example id={selected.id} category={selected.category} zh={zh} />
        </div>
      </div>
      {tab === 'code' && (
        <div id="design-code-panel" role="tabpanel" aria-labelledby="design-code-tab" className="design-code-panel">
          <div className="design-code-toolbar">
            <span>{selected.id}.html</span>
            <CopyButton
              value={source}
              variant="ghost"
              size="small"
              labels={zh ? { idle: '复制', pending: '复制中', success: '已复制', error: '重试' } : { idle: 'Copy', pending: 'Copying', success: 'Copied', error: 'Retry' }}
            />
          </div>
          <pre tabIndex={0}>
            <code>{source}</code>
          </pre>
        </div>
      )}
      <div className="design-preview-footer">
        <span>
          <CheckIcon />
          {zh ? '实时预览' : 'Live preview'}
        </span>
        <span>
          {size} · {size === 'small' ? 28 : size === 'large' ? 40 : 34}px
        </span>
      </div>
    </section>
  );
}
