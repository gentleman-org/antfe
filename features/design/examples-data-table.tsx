'use client';

import { useMemo, type ReactNode } from 'react';
import { DataTable, type DataTableColumn } from '~/components/patterns/data-table';

type Project = { id: string; name: string; status: string };
const PREVIEW_PAGE_SIZE = 2;

export function DataTableExample({ zh }: { zh: boolean }): ReactNode {
  const rows: Project[] = useMemo(
    () => [
      { id: 'antfe', name: 'AntFE', status: zh ? '进行中' : 'Active' },
      { id: 'studio', name: 'Studio', status: zh ? '草稿' : 'Draft' },
      { id: 'archive', name: 'Archive', status: zh ? '已暂停' : 'Paused' },
    ],
    [zh]
  );
  const columns: DataTableColumn<Project>[] = useMemo(
    () => [
      { id: 'name', label: zh ? '项目' : 'Project', value: (row) => row.name },
      { id: 'status', label: zh ? '状态' : 'Status', value: (row) => row.status },
    ],
    [zh]
  );

  return (
    <DataTable
      rows={rows}
      columns={columns}
      pageSize={PREVIEW_PAGE_SIZE}
      locale={zh ? 'zh-CN' : 'en'}
      labels={{
        caption: zh ? '项目列表' : 'Projects',
        search: zh ? '搜索项目' : 'Search projects',
        clear: zh ? '清空搜索' : 'Clear search',
        empty: zh ? '没有匹配的项目' : 'No matching projects',
        previous: zh ? '上一页' : 'Previous',
        next: zh ? '下一页' : 'Next',
        page: zh ? '页' : 'Page',
      }}
    />
  );
}
