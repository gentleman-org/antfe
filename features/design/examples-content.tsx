'use client';

import { useState, type ReactNode } from 'react';
import { Accordion, AccordionItem, AccordionTrigger, AccordionContent } from '~/components/baseui/accordion';
import { Collapsible, CollapsibleTrigger, CollapsibleContent } from '~/components/baseui/collapsible';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '~/components/baseui/tabs';
import { Avatar, AvatarImage, AvatarFallback } from '~/components/baseui/avatar';
import { Meter } from '~/components/baseui/meter';
import { Progress } from '~/components/baseui/progress';
import { Button } from '~/components/baseui/button';
import { ScrollArea, ScrollAreaContent, ScrollAreaViewport, ScrollBar, ScrollThumb } from '~/components/baseui/scroll-area';
import { Separator } from '~/components/baseui/separator';
import { Toast } from '@base-ui/react/toast';
import { NotificationProvider } from '~/components/baseui/toast';
import type { NotificationData } from '~/lib/ui/notifications';
import type { ComponentId } from './catalog';
import { BadgeExample, EmptyExample, SkeletonExample, TableExample } from './examples-table';

function useContentExampleState() {
  const [value, setValue] = useState<number>(64);

  return { value, setValue };
}
function ContentExampleAccordion(): ReactNode {
  return (
    <Accordion defaultValue={['design']} className="w-full">
      {[
        ['design', '设计系统', '一致的组件和连续的反馈。'],
        ['motion', '交互动效', '从输入到结果，每个状态都清晰可见。'],
        ['access', '键盘与焦点', '每个交互都可以通过键盘完成。'],
      ].map(([key, title, content]) => (
        <AccordionItem key={key} value={key}>
          <AccordionTrigger>{title}</AccordionTrigger>
          <AccordionContent>{content}</AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  );
}
function ContentExampleCollapsible(): ReactNode {
  return (
    <Collapsible className="w-full">
      <div className="flex items-center justify-between">
        <span className="text-sm font-medium">{'项目文件'}</span>
        <CollapsibleTrigger render={<Button size="small" variant="outline" />}>{'展开 / 收起'}</CollapsibleTrigger>
      </div>
      <CollapsibleContent>
        <div className="grid gap-2 pt-4">
          {['tokens.css', 'button.tsx', 'tabs.tsx'].map((name) => (
            <div key={name} className="text-muted-foreground rounded-lg border p-3 text-sm">
              {name}
            </div>
          ))}
        </div>
      </CollapsibleContent>
    </Collapsible>
  );
}
function ContentExampleTabs(): ReactNode {
  return (
    <Tabs defaultValue="overview" className="w-full">
      <TabsList>
        <TabsTrigger value="overview">{'概览'}</TabsTrigger>
        <TabsTrigger value="activity">{'动态'}</TabsTrigger>
        <TabsTrigger value="settings">{'设置'}</TabsTrigger>
      </TabsList>
      <TabsContent value="overview">
        <p className="text-muted-foreground py-6 text-sm">{'项目已经准备就绪。'}</p>
      </TabsContent>
      <TabsContent value="activity">
        <p className="text-muted-foreground py-6 text-sm">{'所有更新集中在这里。'}</p>
      </TabsContent>
      <TabsContent value="settings">
        <p className="text-muted-foreground py-6 text-sm">{'按你的习惯调整工作空间。'}</p>
      </TabsContent>
    </Tabs>
  );
}
function ContentExampleAvatar(): ReactNode {
  const {} = useContentExampleState();
  return (
    <div className="flex items-center gap-5">
      <Avatar>
        <AvatarImage
          src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 80 80'%3E%3Crect width='80' height='80' fill='%23c4b5fd'/%3E%3Ccircle cx='40' cy='30' r='13' fill='%237435cd'/%3E%3Cpath d='M13 80a27 27 0 0154 0' fill='%237435cd'/%3E%3C/svg%3E"
          alt="AntFE"
        />
        <AvatarFallback>F</AvatarFallback>
      </Avatar>
      <Avatar>
        <AvatarFallback>AN</AvatarFallback>
      </Avatar>
      <Avatar>
        <AvatarFallback>JD</AvatarFallback>
      </Avatar>
    </div>
  );
}
function ContentExampleMeter({ id }: { id: ComponentId }): ReactNode {
  const { value, setValue } = useContentExampleState();
  return (
    <div className="grid w-full gap-6">
      {id === 'meter' ? (
        <Meter value={value} label={'存储空间'} />
      ) : (
        <>
          <div className="flex justify-between text-sm">
            <span>{'处理进度'}</span>
            <output>{value}%</output>
          </div>
          <Progress value={value} aria-label={'处理进度'} />
        </>
      )}
      <div className="flex justify-between">
        <Button size="small" variant="outline" onClick={() => setValue(Math.max(0, value - 10))}>
          −10
        </Button>
        <Button size="small" variant="outline" onClick={() => setValue(Math.min(100, value + 10))}>
          +10
        </Button>
      </div>
    </div>
  );
}
function ContentExampleToast(): ReactNode {
  const [manager] = useState(() => Toast.createToastManager<NotificationData>());
  const [toastId, setToastId] = useState<string | undefined>(undefined);
  return (
    <NotificationProvider manager={manager}>
      <div className="flex flex-wrap justify-center gap-3">
        <Button
          onClick={() =>
            setToastId(
              manager.add({
                title: '项目已更新',
                description: '更改已保存到工作空间。',
                timeout: 10000,
                data: { severity: 'info' },
              })
            )
          }>
          {'显示通知'}
        </Button>
        <Button variant="outline" onClick={() => setToastId(manager.add({ id: toastId, title: '保存完成', timeout: 10000, data: { severity: 'success' } }))}>
          {'更新同一条'}
        </Button>
        <Button variant="ghost" onClick={() => manager.close()}>
          {'全部关闭'}
        </Button>
      </div>
    </NotificationProvider>
  );
}
function ContentExampleScrollArea({ zh }: { zh: boolean }): ReactNode {
  return (
    <ScrollArea className="h-56 w-full">
      <ScrollAreaViewport aria-label={zh ? '项目列表' : 'Projects'}>
        <ScrollAreaContent className="divide-border grid divide-y ps-3 pe-5">
          {Array.from({ length: 20 }, (_, index) => (
            <div key={index} className="py-2.5 text-sm tabular-nums">
              {zh ? '项目' : 'Project'} {String(index + 1).padStart(2, '0')}
            </div>
          ))}
        </ScrollAreaContent>
      </ScrollAreaViewport>
      <ScrollBar>
        <ScrollThumb />
      </ScrollBar>
    </ScrollArea>
  );
}
function ContentExampleDefault(): ReactNode {
  return (
    <div className="grid w-full gap-5 text-sm">
      <span>{'工作空间'}</span>
      <Separator orientation="horizontal" />
      <div className="flex h-5 items-center gap-4">
        <span>{'设计'}</span>
        <Separator orientation="vertical" />
        <span>{'开发'}</span>
      </div>
    </div>
  );
}
export function ContentExample({ id, zh }: { id: ComponentId; zh: boolean }): ReactNode {
  switch (id) {
    case 'accordion':
      return <ContentExampleAccordion />;
    case 'collapsible':
      return <ContentExampleCollapsible />;
    case 'tabs':
      return <ContentExampleTabs />;
    case 'avatar':
      return <ContentExampleAvatar />;
    case 'badge':
      return <BadgeExample zh={zh} />;
    case 'empty':
      return <EmptyExample zh={zh} />;
    case 'skeleton':
      return <SkeletonExample zh={zh} />;
    case 'table':
      return <TableExample zh={zh} />;
    case 'meter':
      return <ContentExampleMeter id={id} />;
    case 'progress':
      return <ContentExampleMeter id={id} />;
    case 'toast':
      return <ContentExampleToast />;
    case 'scroll-area':
      return <ContentExampleScrollArea zh={zh} />;
    default:
      return <ContentExampleDefault />;
  }
}
