'use client';

import { useId, useState, type ReactNode } from 'react';
import { Reorder, useDragControls } from 'motion/react';
import { GripVerticalIcon } from 'lucide-react';
import { Button } from '~/components/baseui/button';

export type ReorderItem = { id: string; label: string };
type ReorderableListProps = { items: readonly ReorderItem[]; onReorder: (items: ReorderItem[]) => void; label: string; instructions: string };

export function ReorderableList({ items, onReorder, label, instructions }: ReorderableListProps): ReactNode {
  const descriptionId: string = useId();
  const [announcement, setAnnouncement] = useState<string>('');

  function moveByKey(index: number, key: string): boolean {
    if (key !== 'ArrowUp' && key !== 'ArrowDown') return false;
    const next: number = index + (key === 'ArrowUp' ? -1 : 1);
    const item: ReorderItem | undefined = items[index];
    if (item && next >= 0 && next < items.length) {
      const reordered: ReorderItem[] = [...items];
      reordered.splice(index, 1);
      reordered.splice(next, 0, item);
      onReorder(reordered);
      setAnnouncement([item.label, next + 1, items.length].join(' / '));
    }
    return true;
  }

  return (
    <>
      <p id={descriptionId} className="sr-only">
        {instructions}
      </p>
      <Reorder.Group as="ol" axis="y" values={[...items]} onReorder={onReorder} aria-label={label} className="grid gap-2">
        {items.map((item, index) => (
          <SortableRow key={item.id} item={item} label={label} descriptionId={descriptionId} onMove={(key) => moveByKey(index, key)} />
        ))}
      </Reorder.Group>
      <span role="status" className="sr-only">
        {announcement}
      </span>
    </>
  );
}

type SortableRowProps = { item: ReorderItem; label: string; descriptionId: string; onMove: (key: string) => boolean };

function SortableRow({ item, label, descriptionId, onMove }: SortableRowProps): ReactNode {
  const controls = useDragControls();
  const [dragging, setDragging] = useState<boolean>(false);
  return (
    <Reorder.Item
      as="li"
      value={item}
      dragControls={controls}
      dragListener={false}
      onDragStart={() => setDragging(true)}
      onDragEnd={() => setDragging(false)}
      className="ui-sortable-row"
      data-dragging={dragging}>
      <Button
        type="button"
        icon
        size="small"
        variant="ghost"
        className="ui-sortable-handle touch-none"
        aria-label={label + ' ' + item.label}
        aria-describedby={descriptionId}
        onPointerDown={(event) => controls.start(event)}
        onKeyDown={(event) => {
          if (onMove(event.key)) event.preventDefault();
        }}>
        <GripVerticalIcon />
      </Button>
      <span className="text-sm">{item.label}</span>
    </Reorder.Item>
  );
}
