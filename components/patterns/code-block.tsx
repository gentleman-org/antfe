'use client';

import { useMemo, type ReactNode } from 'react';
import type { Element, RootContent } from 'hast';
import { createLowlight } from 'lowlight';
import javascript from 'highlight.js/lib/languages/javascript';
import typescript from 'highlight.js/lib/languages/typescript';
import json from 'highlight.js/lib/languages/json';
import { CopyButton } from '../effects/copy-button';
import type { ActionLabels } from '../effects/action-button';

type CodeBlockProps = { code: string; language: 'javascript' | 'typescript' | 'json' | 'text'; label: string; copyLabels: ActionLabels };
const highlighter = createLowlight({ javascript, typescript, json });

function highlightedNode(node: RootContent, key: string): ReactNode {
  if (node.type === 'text') return node.value;
  if (node.type !== 'element') return null;
  const element: Element = node;
  const className: string = Array.isArray(element.properties.className) ? element.properties.className.join(' ') : '';
  return (
    <span key={key} className={className}>
      {element.children.map((child, index) => highlightedNode(child, `${key}-${index}`))}
    </span>
  );
}

// 高亮复用编辑器已采用的lowlight；AST只输出文本和span，不接收原始HTML。
export function CodeBlock({ code, language, label, copyLabels }: CodeBlockProps): ReactNode {
  const content: ReactNode = useMemo(
    () => (language === 'text' ? code : highlighter.highlight(language, code).children.map((node, index) => highlightedNode(node, String(index)))),
    [code, language]
  );
  return (
    <figure className="ui-code-block w-full min-w-0">
      <figcaption className="text-muted-foreground flex items-center justify-between gap-3 border-b px-4 py-2 text-xs">
        <span>{label}</span>
        <CopyButton value={code} labels={copyLabels} variant="ghost" size="small" />
      </figcaption>
      <pre tabIndex={0} aria-label={label} className="overflow-x-auto p-4 text-sm leading-6">
        <code>{content}</code>
      </pre>
    </figure>
  );
}
