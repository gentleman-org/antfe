'use client';

import { useState, type ReactNode } from 'react';
import { FolderIcon, LayersIcon } from 'lucide-react';
import { Button } from '~/components/baseui/button';
import { Card, CardContent, CardHeader, CardTitle } from '~/components/baseui/card';
import { Empty, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle } from '~/components/baseui/empty';
import { Input } from '~/components/baseui/input';
import { NativeSelect } from '~/components/baseui/native-select';
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from '~/components/baseui/sheet';
import { Sidebar, SidebarMenuButton, SidebarProvider, SidebarTrigger } from '~/components/baseui/sidebar';
import { Surface } from '~/components/baseui/surface';
import { FormCheck } from '~/components/forms/FormCheck';
import { FormField } from '~/components/forms/FormField';
import { FormMessage } from '~/components/forms/FormMessage';
import { Reveal } from '~/components/motion/reveal';
import { CodeBlock } from '~/components/patterns/code-block';
import { DatePicker } from '~/components/patterns/date-range-picker';
import { InlineEdit, NumberField, PasswordField, SearchField } from '~/components/patterns/fields';
import { parseMinorUnits } from '~/components/patterns/money';
import { SeriesChart } from '~/components/patterns/series-chart';

const points = [
  { label: '周一', value: 18, secondary: 10 },
  { label: '周二', value: 26, secondary: 14 },
  { label: '周三', value: 23, secondary: 18 },
  { label: '周四', value: 37, secondary: 22 },
  { label: '周五', value: 49, secondary: 25 },
];

function FormPatterns(): ReactNode {
  const [search, setSearch] = useState<string>('');
  const [name, setName] = useState<string>('家园活动');
  const [count, setCount] = useState<number>(1);
  const [agreed, setAgreed] = useState<boolean>(false);
  const [amount, setAmount] = useState<string>('12.50');
  const minorUnits: number | null = parseMinorUnits(amount, 'zh-CN', 2);

  return (
    <div className="grid max-w-lg gap-4">
      <FormField id="demo-search" label="搜索项目">
        <SearchField id="demo-search" value={search} onValueChange={setSearch} clearLabel="清空搜索" />
      </FormField>
      <FormField id="demo-password" label="访问口令">
        <PasswordField id="demo-password" showLabel="显示口令" hideLabel="隐藏口令" autoComplete="off" />
      </FormField>
      <FormField id="demo-status" label="活动状态">
        <NativeSelect id="demo-status">
          <option>筹备中</option>
          <option>已发布</option>
        </NativeSelect>
      </FormField>
      <div className="flex flex-wrap items-center gap-3">
        <InlineEdit label="编辑活动名称" value={name} onValueChange={setName} maxLength={32} disabled={false} />
        <NumberField
          value={count}
          onValueChange={setCount}
          min={1}
          max={20}
          step={1}
          label="报名人数"
          increaseLabel="增加人数"
          decreaseLabel="减少人数"
          disabled={false}
          size={undefined}
        />
      </div>
      <FormField id="demo-amount" label="金额（元）">
        <Input id="demo-amount" inputMode="decimal" value={amount} onValueChange={setAmount} />
        <FormMessage kind={minorUnits === null ? 'error' : 'status'} message={minorUnits === null ? '请输入有效金额' : `${minorUnits} 分`} />
      </FormField>
      <FormCheck id="demo-reminders" label="接收活动提醒" checked={agreed} disabled={false} onChange={setAgreed} />
    </div>
  );
}

export function CompositionExamples(): ReactNode {
  const [day, setDay] = useState<Date>();
  const [kind, setKind] = useState<'area' | 'bar' | 'line' | 'donut'>('area');

  return (
    <>
      <section data-extension="calendar">
        <h3>Calendar</h3>
        <DatePicker label="选择日期" value={day} onValueChange={setDay} disabled={false} />
      </section>
      <section data-extension="fields">
        <h3>Form Patterns</h3>
        <FormPatterns />
      </section>
      <section data-extension="chart">
        <h3>Series Chart</h3>
        <NativeSelect aria-label="图表类型" value={kind} onChange={(event) => setKind(event.target.value as typeof kind)}>
          <option value="area">面积图</option>
          <option value="bar">柱状图</option>
          <option value="line">折线图</option>
          <option value="donut">环形图</option>
        </NativeSelect>
        <SeriesChart kind={kind} points={points} label="活动访问" secondaryLabel="报名人数" className="mt-5" />
      </section>
      <section data-extension="code-block">
        <h3>Code Block</h3>
        <CodeBlock
          code={'const event = { title: "家园活动", status: "published" };'}
          language="typescript"
          label="event.ts"
          copyLabels={{ idle: '复制', pending: '复制中', success: '已复制', error: '重试' }}
        />
      </section>
      <section data-extension="surfaces">
        <h3>Surface · Card · Empty</h3>
        <Reveal className="grid gap-4 sm:grid-cols-2" delay={0}>
          <Card className="gap-3 shadow-none">
            <CardHeader>
              <CardTitle>家园活动</CardTitle>
            </CardHeader>
            <CardContent>活动发布后会出现在这里。</CardContent>
          </Card>
          <Surface>
            <Empty>
              <EmptyHeader>
                <EmptyMedia variant="icon">
                  <FolderIcon />
                </EmptyMedia>
                <EmptyTitle>暂无草稿</EmptyTitle>
                <EmptyDescription>保存草稿后可从这里继续编辑。</EmptyDescription>
              </EmptyHeader>
            </Empty>
          </Surface>
        </Reveal>
      </section>
      <section data-extension="sheet-sidebar">
        <h3>Sheet · Sidebar</h3>
        <Sheet>
          <SheetTrigger render={<Button variant="outline" />}>打开侧边面板</SheetTrigger>
          <SheetContent side="right">
            <SheetTitle>活动设置</SheetTitle>
            <p className="text-muted-foreground mt-3 text-sm">调整活动的发布范围。</p>
          </SheetContent>
        </Sheet>
        <SidebarProvider className="mt-4 min-h-0 rounded-xl border" aria-label="侧边栏示例">
          <Sidebar collapsible="icon" className="static h-24 px-2 py-2">
            <SidebarMenuButton isActive>
              <LayersIcon />
              <span>活动</span>
            </SidebarMenuButton>
          </Sidebar>
          <div className="p-2">
            <SidebarTrigger aria-label="切换侧边栏" />
          </div>
        </SidebarProvider>
      </section>
    </>
  );
}
