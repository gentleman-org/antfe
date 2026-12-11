import { find } from 'linkifyjs';
import type { ReactNode } from 'react';

export function PlainText({ text, className }: { text: string; className?: string }) {
  const links = find(text, 'url').filter(({ value }) => /^https:\/\//i.test(value));
  let offset = 0;
  const parts: ReactNode[] = [];
  for (const { start, end, value } of links) {
    parts.push(text.slice(offset, start));
    parts.push(
      <a key={start} href={value} rel="noreferrer" target="_blank" className="text-primary underline underline-offset-4">
        {value}
      </a>
    );
    offset = end;
  }
  parts.push(text.slice(offset));
  return <div className={'wrap-anywhere whitespace-pre-wrap ' + (className ?? '')}>{parts}</div>;
}
