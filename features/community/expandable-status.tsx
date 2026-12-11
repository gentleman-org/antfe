'use client';

import { useState } from 'react';
import { Button } from '~/components/baseui/button';
import { PlainText } from './plain-text';

const PREVIEW_GRAPHEMES = 320;
const PREVIEW_LINES = 6;
const segmenter = new Intl.Segmenter(undefined, { granularity: 'grapheme' });

export function ExpandableStatus({ text, zh }: { text: string; zh: boolean }) {
  const [expanded, setExpanded] = useState(false);
  const lines = text.split('\n');
  const prefix = lines.slice(0, PREVIEW_LINES).join('\n');
  const end = Array.from(segmenter.segment(prefix))[PREVIEW_GRAPHEMES]?.index;
  const truncated = end !== undefined || lines.length > PREVIEW_LINES;
  return (
    <>
      <PlainText className="leading-relaxed" text={truncated && !expanded ? prefix.slice(0, end).trimEnd() + '…' : text} />
      {truncated && (
        <Button variant="link" size="small" className="px-0" aria-expanded={expanded} onClick={() => setExpanded(!expanded)}>
          {expanded ? (zh ? '收起' : 'Show less') : zh ? '展开' : 'Show more'}
        </Button>
      )}
    </>
  );
}
