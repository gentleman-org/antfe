'use client';

import { useEffect, useState, type ReactNode } from 'react';
import Image from 'next/image';
import { AnimatePresence, m } from 'motion/react';
import { ImagePlusIcon, UserRoundIcon } from 'lucide-react';
import { Button } from '~/components/baseui/button';
import { INSTANT, springs } from '~/components/motion/tokens';
import { useReducedMotionPreference } from '~/hooks/use-reduced-motion';
import { matchesFile, useFileSelection, type FileAccept } from '~/hooks/use-file-selection';

type AvatarUploadProps = {
  value: File | null;
  onValueChange: (value: File | null) => void;
  label: string;
  removeLabel: string;
  invalidLabel: string;
  maxBytes: number;
  disabled: boolean;
};
const ACCEPT: FileAccept = { 'image/png': ['.png'], 'image/jpeg': ['.jpg', '.jpeg'], 'image/webp': ['.webp'] };

// 本地预览与上传任务分开；文件规则复用dropzone，真实上传状态由业务提供。
export function AvatarUpload({ value, onValueChange, label, removeLabel, invalidLabel, maxBytes, disabled }: AvatarUploadProps): ReactNode {
  const [preview, setPreview] = useState<string | null>(null);
  const [error, setError] = useState<boolean>(false);
  const reduced: boolean = useReducedMotionPreference();
  useEffect(() => {
    const url: string | null = value ? URL.createObjectURL(value) : null;
    // eslint-disable-next-line react-hooks/set-state-in-effect -- 对象URL是浏览器资源，必须在effect中配对创建、更新和释放。
    setPreview(url);
    return () => {
      if (url) URL.revokeObjectURL(url);
    };
  }, [value]);
  const { buttonProps, inputProps, dragging } = useFileSelection({
    accept: ACCEPT,
    multiple: false,
    disabled,
    onSelect: (files) => {
      const file: File | undefined = files[0];
      if (!file) return;
      const invalid: boolean = files.length !== 1 || file.size > maxBytes || !matchesFile(file, ACCEPT);
      setError(invalid);
      if (!invalid) onValueChange(file);
    },
  });
  return (
    <div className="grid justify-items-center gap-3">
      <input {...inputProps} aria-label={label} />
      <button {...buttonProps} aria-label={label} className="ui-avatar-upload" data-drag={dragging} data-disabled={disabled}>
        <AnimatePresence initial={false}>
          {preview ? (
            <m.span
              key={preview}
              className="absolute inset-0"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={reduced ? INSTANT : springs.snappy}>
              <Image src={preview} alt={label} fill unoptimized sizes="96px" className="object-cover" onError={() => setError(true)} />
            </m.span>
          ) : (
            <UserRoundIcon className="text-muted-foreground size-8" aria-hidden="true" />
          )}
        </AnimatePresence>
        <span className="ui-avatar-upload-action" aria-hidden="true">
          <ImagePlusIcon className="size-4" />
        </span>
      </button>
      {value && (
        <Button
          type="button"
          size="small"
          variant="ghost"
          disabled={disabled}
          onClick={() => {
            onValueChange(null);
            setError(false);
          }}>
          {removeLabel}
        </Button>
      )}
      {error && (
        <p role="alert" className="text-destructive text-xs">
          {invalidLabel}
        </p>
      )}
    </div>
  );
}
