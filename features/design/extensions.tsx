'use client';

import { useState, type ReactNode } from 'react';
import { DateRangePicker, type DateRangeValue } from '~/components/patterns/date-range-picker';
import { FileDropzone } from '~/components/patterns/file-dropzone';
import { AvatarUpload } from '~/components/patterns/avatar-upload';
import { MultiSelect, TagInput } from '~/components/patterns/multi-select';
import { Badge } from '~/components/baseui/badge';
import { Skeleton } from '~/components/baseui/skeleton';
import { Alert, AlertTitle, AlertDescription } from '~/components/baseui/alert';
import { CompositionExamples } from './composition-examples';
import { DataTableExample } from './examples-data-table';

export default function Extensions({ zh }: { zh: boolean }): ReactNode {
  const [range, setRange] = useState<DateRangeValue | undefined>(undefined);
  const [files, setFiles] = useState<File[]>([]);
  const [avatar, setAvatar] = useState<File | null>(null);
  const [choices, setChoices] = useState<string[]>(['design']);
  const [tags, setTags] = useState<string[]>(['AntFE']);
  const options = [
    { value: 'design', label: '设计' },
    { value: 'engineering', label: '开发' },
    { value: 'research', label: '研究' },
  ];
  return (
    <div className="design-extension-list">
      <section data-extension="data-table">
        <h2>Data Table</h2>
        <DataTableExample zh={zh} />
      </section>
      <section data-extension="date-range">
        <h2>Date Range</h2>
        <DateRangePicker
          value={range}
          onValueChange={setRange}
          label={'选择日期'}
          applyLabel={'应用'}
          cancelLabel={'取消'}
          locale="zh-CN"
          min={undefined}
          max={undefined}
          disabled={false}
        />
      </section>
      <section data-extension="multi-select">
        <h2>Multi Select</h2>
        <MultiSelect
          options={options}
          value={choices}
          onValueChange={setChoices}
          label={'添加领域'}
          searchLabel={'搜索领域'}
          emptyLabel={'无结果'}
          removeLabel={'移除'}
          disabled={false}
        />
      </section>
      <section data-extension="tag-input">
        <h2>Tag Input</h2>
        <TagInput value={tags} onValueChange={setTags} label={'项目标签'} placeholder={'添加标签'} removeLabel={'移除'} maxTags={5} disabled={false} />
      </section>
      <section data-extension="upload">
        <h2>File Upload</h2>
        <FileDropzone
          files={files}
          onFilesChange={setFiles}
          accept={{ 'text/plain': ['.txt'] }}
          maxCount={3}
          maxBytes={1048576}
          label={'选择或拖入文件'}
          hint={'TXT，最多 3 个，每个 1 MB'}
          removeLabel={'移除'}
          invalidLabel={'文件不符合要求'}
          disabled={false}
        />
      </section>
      <section data-extension="avatar-upload">
        <h2>Avatar Upload</h2>
        <AvatarUpload value={avatar} onValueChange={setAvatar} label={'选择头像'} removeLabel={'移除头像'} invalidLabel={'请选择有效图片'} maxBytes={1048576} disabled={false} />
      </section>
      <section data-extension="feedback">
        <h2>{'状态与反馈'}</h2>
        <div className="mb-6 flex flex-wrap gap-2">
          <Badge>Active</Badge>
          <Badge variant="outline">Draft</Badge>
          <Badge variant="destructive">Error</Badge>
        </div>
        <Alert>
          <AlertTitle>{'项目已更新'}</AlertTitle>
          <AlertDescription>{'所有更改已保存。'}</AlertDescription>
        </Alert>
        <div className="mt-6 grid gap-3">
          <Skeleton className="h-4 w-2/3" />
          <Skeleton className="h-4 w-1/2" />
        </div>
      </section>
      <CompositionExamples />
    </div>
  );
}
