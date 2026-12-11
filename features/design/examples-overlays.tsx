'use client';

import { useRef, type ReactNode } from 'react';
import { Button } from '~/components/baseui/button';
import { Input } from '~/components/baseui/input';
import { Dialog, DialogTrigger, DialogContent, DialogTitle, DialogDescription, DialogClose, DialogFooter } from '~/components/baseui/dialog';
import {
  AlertDialog,
  AlertDialogTrigger,
  AlertDialogContent,
  AlertDialogTitle,
  AlertDialogDescription,
  AlertDialogCancel,
  AlertDialogAction,
  AlertDialogFooter,
} from '~/components/baseui/alert-dialog';
import { Drawer, DrawerTrigger, DrawerContent, DrawerTitle, DrawerDescription, DrawerClose, DrawerHeader, DrawerFooter } from '~/components/baseui/drawer';
import { Popover, PopoverTrigger, PopoverContent, PopoverTitle, PopoverDescription } from '~/components/baseui/popover';
import { Tooltip, TooltipTrigger, TooltipContent } from '~/components/baseui/tooltip';
import { PreviewCard, PreviewCardTrigger, PreviewCardContent } from '~/components/baseui/preview-card';
import { notify } from '~/lib/ui/notifications';
import type { ComponentId } from './catalog';

export function OverlayExample({ id }: { id: ComponentId }): ReactNode {
  const cancel = useRef<HTMLButtonElement>(null);
  if (id === 'dialog')
    return (
      <Dialog>
        <DialogTrigger render={<Button />}>{'新建项目'}</DialogTrigger>
        <DialogContent>
          <DialogTitle>{'新建项目'}</DialogTitle>
          <DialogDescription>{'为接下来的想法留一个位置。'}</DialogDescription>
          <Input aria-label={'项目名称'} placeholder={'项目名称'} />
          <DialogFooter>
            <DialogClose render={<Button variant="outline" />}>{'取消'}</DialogClose>
            <DialogClose render={<Button />} onClick={() => notify.success('已创建')}>
              {'创建'}
            </DialogClose>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    );
  if (id === 'alert-dialog')
    return (
      <AlertDialog>
        <AlertDialogTrigger render={<Button variant="destructive" />}>{'删除项目'}</AlertDialogTrigger>
        <AlertDialogContent initialFocus={cancel}>
          <AlertDialogTitle>{'删除这个项目？'}</AlertDialogTitle>
          <AlertDialogDescription>{'删除后无法恢复。'}</AlertDialogDescription>
          <AlertDialogFooter>
            <AlertDialogCancel ref={cancel}>{'取消'}</AlertDialogCancel>
            <AlertDialogAction variant="destructive" onClick={() => notify.success('已删除')}>
              {'删除'}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    );
  if (id === 'drawer')
    return (
      <Drawer>
        <DrawerTrigger render={<Button />}>{'打开面板'}</DrawerTrigger>
        <DrawerContent>
          <DrawerHeader>
            <DrawerTitle className="text-xl font-semibold">{'你的工作方式'}</DrawerTitle>
            <DrawerDescription className="text-muted-foreground text-sm">{'向下拖动关闭。'}</DrawerDescription>
          </DrawerHeader>
          <div className="grid gap-3 px-5 pb-8">
            {['Design', 'Engineering', 'Research'].map((name) => (
              <div key={name} className="rounded-xl border p-4 text-sm">
                {name}
              </div>
            ))}
          </div>
          <DrawerFooter>
            <DrawerClose render={<Button variant="outline" />}>{'关闭'}</DrawerClose>
          </DrawerFooter>
        </DrawerContent>
      </Drawer>
    );
  if (id === 'popover')
    return (
      <Popover>
        <PopoverTrigger render={<Button variant="outline" />}>{'项目设置'}</PopoverTrigger>
        <PopoverContent>
          <PopoverTitle className="mb-1 text-sm font-medium">{'工作空间'}</PopoverTitle>
          <PopoverDescription className="text-muted-foreground mb-4 text-xs">{'更新项目名称。'}</PopoverDescription>
          <Input aria-label={'工作空间名称'} defaultValue="Studio" />
        </PopoverContent>
      </Popover>
    );
  if (id === 'preview-card')
    return (
      <PreviewCard>
        <PreviewCardTrigger href="https://base-ui.com" className="text-primary text-sm underline underline-offset-4">
          @forma
        </PreviewCardTrigger>
        <PreviewCardContent>
          <div className="bg-primary text-primary-foreground mb-3 grid size-10 place-items-center rounded-xl">F</div>
          <p className="text-sm font-medium">AntFE Studio</p>
          <p className="text-muted-foreground mt-1 text-sm">{'设计与创造。'}</p>
        </PreviewCardContent>
      </PreviewCard>
    );
  return (
    <Tooltip>
      <TooltipTrigger aria-label={'保存到工作空间'} render={<Button variant="outline" />}>
        {'悬停或聚焦'}
      </TooltipTrigger>
      <TooltipContent>{'保存到工作空间'}</TooltipContent>
    </Tooltip>
  );
}
