'use client';

import { useState, type ReactNode } from 'react';
import { AnimatePresence, m } from 'motion/react';
import { FileIcon, UploadIcon, XIcon } from 'lucide-react';
import { Button } from '~/components/baseui/button';
import { INSTANT, springs } from '~/components/motion/tokens';
import { useReducedMotionPreference } from '~/hooks/use-reduced-motion';
import { matchesFile, useFileSelection, type FileAccept } from '~/hooks/use-file-selection';

type FileDropzoneProps = {
  files: readonly File[];
  onFilesChange: (files: File[]) => void;
  accept: FileAccept;
  maxCount: number;
  maxBytes: number;
  label: string;
  hint: string;
  removeLabel: string;
  invalidLabel: string;
  disabled: boolean;
};

// 文件选择与上传分离：不创建虚假进度，网络任务和服务端校验仍归业务域。
export function FileDropzone({ files, onFilesChange, accept, maxCount, maxBytes, label, hint, removeLabel, invalidLabel, disabled }: FileDropzoneProps): ReactNode {
  const [error, setError] = useState<string>('');
  const reduced: boolean = useReducedMotionPreference();
  function select(selected: File[]): void {
    const additions: File[] = Array.from(new Map(selected.map((file) => [fileKey(file), file])).values()).filter(
      (file) => !files.some((existing) => fileKey(existing) === fileKey(file))
    );
    if (selected.some((file) => file.size > maxBytes || !matchesFile(file, accept)) || files.length + additions.length > maxCount) {
      setError(invalidLabel);
      return;
    }
    setError('');
    onFilesChange([...files, ...additions]);
  }
  const { buttonProps, inputProps, dragging } = useFileSelection({
    accept,
    multiple: maxCount > 1,
    disabled,
    onSelect: select,
  });
  return (
    <div>
      <input {...inputProps} aria-label={label} />
      <button {...buttonProps} className="ui-dropzone w-full" data-drag={dragging} data-disabled={disabled}>
        <UploadIcon className="text-muted-foreground size-6" />
        <span className="text-sm font-medium">{label}</span>
        <span className="text-muted-foreground text-xs">{hint}</span>
      </button>
      {error && (
        <p role="alert" className="text-destructive mt-2 text-xs">
          {error}
        </p>
      )}
      <div className="ui-file-list">
        <AnimatePresence initial={false}>
          {files.map((file) => (
            <m.div
              layout
              key={`${file.name}-${file.lastModified}-${file.size}`}
              className="ui-file-row"
              initial={{ opacity: 0, y: reduced ? 0 : 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, x: reduced ? 0 : -12 }}
              transition={reduced ? INSTANT : springs.snappy}>
              <FileIcon className="text-muted-foreground size-4 shrink-0" />
              <span className="text-sm">{file.name}</span>
              <span className="text-muted-foreground text-xs">{Math.ceil(file.size / 1024)} KB</span>
              <Button
                type="button"
                variant="ghost"
                icon
                size="small"
                aria-label={`${removeLabel} ${file.name}`}
                disabled={disabled}
                onClick={() => {
                  onFilesChange(files.filter((item) => item !== file));
                  setError('');
                }}>
                <XIcon />
              </Button>
            </m.div>
          ))}
        </AnimatePresence>
      </div>
    </div>
  );
}

function fileKey(file: File): string {
  return `${file.name}-${file.lastModified}-${file.size}`;
}
