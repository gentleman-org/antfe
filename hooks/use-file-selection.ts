'use client';

import { useRef, useState, type ComponentProps } from 'react';

export type FileAccept = Readonly<Record<string, readonly string[]>>;
type FileSelection = {
  accept: FileAccept;
  disabled: boolean;
  multiple: boolean;
  onSelect: (files: File[]) => void;
};

export function matchesFile(file: File, accept: FileAccept): boolean {
  const name: string = file.name.toLowerCase();
  return Object.entries(accept).some(([mime, extensions]) => {
    const typeMatches: boolean = mime.endsWith('/*') ? file.type.startsWith(mime.slice(0, -1)) : file.type === mime;
    return typeMatches || extensions.some((extension) => name.endsWith(extension.toLowerCase()));
  });
}

export function useFileSelection({ accept, disabled, multiple, onSelect }: FileSelection) {
  const input = useRef<HTMLInputElement>(null);
  const [dragging, setDragging] = useState<boolean>(false);
  const inputProps: ComponentProps<'input'> = {
    ref: input,
    type: 'file',
    hidden: true,
    disabled,
    multiple,
    accept: Object.entries(accept)
      .flatMap(([mime, extensions]) => [mime, ...extensions])
      .join(','),
    onChange(event) {
      onSelect(Array.from(event.currentTarget.files ?? []));
      event.currentTarget.value = '';
    },
  };
  const buttonProps: ComponentProps<'button'> = {
    type: 'button',
    disabled,
    onClick: () => input.current?.click(),
    onDragOver(event) {
      if (!event.dataTransfer.types.includes('Files')) return;
      event.preventDefault();
      if (!disabled) setDragging(true);
    },
    onDragLeave(event) {
      if (!(event.relatedTarget instanceof Node) || !event.currentTarget.contains(event.relatedTarget)) setDragging(false);
    },
    onDrop(event) {
      event.preventDefault();
      setDragging(false);
      if (!disabled) onSelect(Array.from(event.dataTransfer.files));
    },
  };
  return { inputProps, buttonProps, dragging };
}
