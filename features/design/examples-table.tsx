import type { ReactNode } from 'react';
import { Badge } from '~/components/baseui/badge';
import { Empty, EmptyDescription, EmptyHeader, EmptyTitle } from '~/components/baseui/empty';
import { Skeleton } from '~/components/baseui/skeleton';
import { Table, TableBody, TableCaption, TableCell, TableFooter, TableHead, TableHeader, TableRow } from '~/components/baseui/table';

type ExampleProps = { zh: boolean };

export function TableExample({ zh }: ExampleProps): ReactNode {
  const rows = [
    { name: 'AntFE', owner: 'Community Team', status: zh ? '进行中' : 'Active', variant: 'default' },
    { name: 'Studio', owner: 'Design Team', status: zh ? '草稿' : 'Draft', variant: 'outline' },
    { name: 'Archive', owner: 'Platform Team', status: zh ? '已暂停' : 'Paused', variant: 'secondary' },
  ] as const;

  return (
    <Table className="min-w-80">
      <TableCaption>{zh ? '项目概览' : 'Project overview'}</TableCaption>
      <TableHeader>
        <TableRow>
          <TableHead scope="col">{zh ? '项目' : 'Project'}</TableHead>
          <TableHead scope="col">{zh ? '维护团队' : 'Maintainers'}</TableHead>
          <TableHead scope="col">{zh ? '状态' : 'Status'}</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {rows.map((row) => (
          <TableRow key={row.name}>
            <TableHead scope="row">{row.name}</TableHead>
            <TableCell>{row.owner}</TableCell>
            <TableCell>
              <Badge variant={row.variant}>{row.status}</Badge>
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
      <TableFooter>
        <TableRow>
          <TableHead scope="row" colSpan={2}>
            {zh ? '项目总数' : 'Total projects'}
          </TableHead>
          <TableCell>{rows.length}</TableCell>
        </TableRow>
      </TableFooter>
    </Table>
  );
}

export function BadgeExample({ zh }: ExampleProps): ReactNode {
  return (
    <div className="flex flex-wrap items-center gap-2">
      <Badge>{zh ? '进行中' : 'Active'}</Badge>
      <Badge variant="outline">{zh ? '草稿' : 'Draft'}</Badge>
      <Badge variant="secondary">{zh ? '已暂停' : 'Paused'}</Badge>
      <Badge variant="destructive">{zh ? '失败' : 'Failed'}</Badge>
    </div>
  );
}

export function EmptyExample({ zh }: ExampleProps): ReactNode {
  return (
    <Empty className="border">
      <EmptyHeader>
        <EmptyTitle>{zh ? '暂无项目' : 'No projects yet'}</EmptyTitle>
        <EmptyDescription>{zh ? '添加到工作区的项目会显示在这里。' : 'Projects added to this workspace will appear here.'}</EmptyDescription>
      </EmptyHeader>
    </Empty>
  );
}

export function SkeletonExample({ zh }: ExampleProps): ReactNode {
  return (
    <div role="status" className="grid gap-3">
      <span className="sr-only">{zh ? '正在加载项目' : 'Loading projects'}</span>
      <Skeleton aria-hidden="true" className="h-4 w-2/5 motion-reduce:animate-none" />
      <Skeleton aria-hidden="true" className="h-8 w-full motion-reduce:animate-none" />
      <Skeleton aria-hidden="true" className="h-8 w-full motion-reduce:animate-none" />
    </div>
  );
}
