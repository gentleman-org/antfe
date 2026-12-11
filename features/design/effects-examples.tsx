'use client';

import { useRef, useState, type ReactNode } from 'react';
import { ArrowUpRightIcon, SparklesIcon, SaveIcon, CopyIcon, Share2Icon, FileTextIcon } from 'lucide-react';
import { Button } from '~/components/baseui/button';
import { Switch } from '~/components/baseui/switch';
import { ActionButton } from '~/components/effects/action-button';
import { CopyButton } from '~/components/effects/copy-button';
import { ConfirmMorph } from '~/components/effects/confirm-morph';
import { AnimatedCounter } from '~/components/effects/animated-counter';
import { AnimatedButtonGroup } from '~/components/effects/animated-button-group';
import { ReorderableList, type ReorderItem } from '~/components/effects/reorderable-list';
import { ElasticSlider } from '~/components/effects/elastic-slider';
import { MagneticButton } from '~/components/effects/magnetic-button';
import { GradientButton, GradientButtonLink } from '~/components/effects/gradient-button';
import { HoldToConfirm } from '~/components/effects/hold-to-confirm';
import { SwipeActions } from '~/components/effects/swipe-actions';
import type { EffectId } from './effects-catalog';

function ElasticExample(): ReactNode {
  const [value, setValue] = useState<number[]>([50]);
  return (
    <div className="grid w-full gap-5">
      <output className="text-center text-3xl font-medium tabular-nums">{value[0]}</output>
      <ElasticSlider value={value} onValueChange={setValue} min={0} max={100} step={5} aria-label={'弹性滑块'} />
    </div>
  );
}
function ActionExample(): ReactNode {
  const task = useRef<(() => void) | null>(null);
  const [fail, setFail] = useState<boolean>(false);
  return (
    <div className="grid justify-items-center gap-4">
      <div className="flex flex-wrap items-center justify-center gap-3">
        <ActionButton
          labels={{ idle: '保存', pending: '保存中', success: '已保存', error: '重试' }}
          action={() =>
            new Promise<void>((resolve, reject) => {
              task.current = () => {
                task.current = null;
                if (fail) reject(new Error('展示任务按选择返回失败'));
                else resolve();
              };
            })
          }
        />
        <Button size="small" variant="ghost" onClick={() => task.current?.()}>
          {'完成'}
        </Button>
      </div>
      <label className="flex items-center gap-2 text-xs">
        <Switch size="small" checked={fail} onCheckedChange={setFail} />
        {'失败场景'}
      </label>
    </div>
  );
}
function ConfirmExample(): ReactNode {
  return (
    <ConfirmMorph
      label={'归档'}
      prompt={'归档此项目？'}
      cancelLabel={'取消'}
      labels={{ idle: '保存', pending: '保存中', success: '已保存', error: '重试' }}
      action={() => Promise.resolve()}
      disabled={false}
    />
  );
}
function CounterExample(): ReactNode {
  const [count, setCount] = useState<number>(12840);
  return (
    <div className="grid justify-items-center gap-5">
      <AnimatedCounter value={count} locale="zh-CN" options={{}} className="text-4xl font-medium tracking-tight" />
      <Button variant="outline" size="small" onClick={() => setCount(count + 137)}>
        +137
      </Button>
    </div>
  );
}
function ReorderExample(): ReactNode {
  const [items, setItems] = useState<ReorderItem[]>([
    { id: 'one', label: 'Research' },
    { id: 'two', label: 'Design' },
    { id: 'three', label: 'Build' },
  ]);
  return <ReorderableList items={items} onReorder={setItems} label="工作流程" instructions="聚焦拖动手柄后，使用上下方向键调整顺序。" />;
}
function MagneticExample(): ReactNode {
  return (
    <MagneticButton>
      <SparklesIcon />
      Magnetic
    </MagneticButton>
  );
}
// 点击只更新示例状态；提交走原生表单，链接保持可复制的真实地址。
function GradientExample(): ReactNode {
  const [count, setCount] = useState<number>(0);
  return (
    <form
      className="grid justify-items-center gap-4"
      onSubmit={(event) => {
        event.preventDefault();
        setCount((value) => value + 1);
      }}>
      <div className="flex flex-wrap items-center justify-center gap-3">
        <GradientButton type="submit">
          {'探索'}
          <ArrowUpRightIcon />
        </GradientButton>
        <GradientButton disabled>{'不可用'}</GradientButton>
        <GradientButtonLink href="#button">{'基础按钮'}</GradientButtonLink>
      </div>
      <output aria-label={'提交次数'} className="text-muted-foreground text-xs">
        {count}
      </output>
    </form>
  );
}
function CopyExample(): ReactNode {
  return <CopyButton variant="outline" value="Base UI + Tailwind CSS + Motion" labels={{ idle: '复制', pending: '复制中', success: '已复制', error: '重试' }} />;
}
function GroupExample(): ReactNode {
  const [value, setValue] = useState<string>('save');
  const items = [
    { value: 'save', label: '保存', icon: <SaveIcon /> },
    { value: 'copy', label: '复制', icon: <CopyIcon /> },
    { value: 'share', label: '分享', icon: <Share2Icon /> },
  ];
  return (
    <div className="grid max-w-full gap-5">
      <AnimatedButtonGroup items={items} value={value} onValueChange={setValue} label={'操作组'} appearance="joined" />
      <AnimatedButtonGroup items={items} value={value} onValueChange={setValue} label={'展开操作'} appearance="expanding" />
    </div>
  );
}
function HoldExample(): ReactNode {
  const [count, setCount] = useState<number>(0);
  const [version, setVersion] = useState<number>(0);
  const task = useRef<(() => void) | null>(null);
  return (
    <div className="grid justify-items-center gap-4">
      <div className="flex flex-wrap items-center justify-center gap-2">
        <HoldToConfirm
          key={version}
          variant="outline"
          duration={800}
          labels={{
            idle: '长按归档',
            pending: '归档中',
            success: '已归档',
            error: '重试',
          }}
          instructions={'按住800毫秒确认，松开或移出取消；键盘按住空格或回车。'}
          onConfirm={() =>
            new Promise<void>((resolve) => {
              task.current = () => {
                task.current = null;
                setCount((value) => value + 1);
                resolve();
              };
            })
          }
        />
        <Button size="small" variant="ghost" onClick={() => task.current?.()}>
          {'完成归档'}
        </Button>
        <Button
          size="small"
          variant="ghost"
          onClick={() => {
            task.current = null;
            setVersion((value) => value + 1);
          }}>
          {'重置'}
        </Button>
      </div>
      <output aria-label={'归档次数'} className="text-muted-foreground text-xs">
        {count}
      </output>
    </div>
  );
}
function SwipeExample(): ReactNode {
  const [archived, setArchived] = useState<boolean>(false);
  return (
    <SwipeActions
      label={'项目草稿'}
      openLabel={'显示操作'}
      closeLabel={'收起操作'}
      actionWidth={96}
      actions={
        <Button size="small" variant="destructive" disabled={archived} onClick={() => setArchived(true)}>
          {'归档草稿'}
        </Button>
      }>
      <div className="flex min-w-0 items-center gap-2">
        <FileTextIcon className="text-muted-foreground size-4 shrink-0" />
        <span className="truncate text-sm">{archived ? '已归档' : '项目草稿'}</span>
      </div>
    </SwipeActions>
  );
}

export const EFFECT_EXAMPLES: Record<EffectId, () => ReactNode> = {
  'gradient-button': GradientExample,
  'elastic-slider': ElasticExample,
  'action-morph': ActionExample,
  'confirm-morph': ConfirmExample,
  'rolling-number': CounterExample,
  reorder: ReorderExample,
  'magnetic-metallic': MagneticExample,
  'icon-swap': CopyExample,
  'animated-button-group': GroupExample,
  'hold-to-confirm': HoldExample,
  'swipe-actions': SwipeExample,
};
