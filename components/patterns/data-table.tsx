'use client';

import { useState, type ReactNode } from 'react';
import { ArrowDownIcon, ArrowUpIcon, ChevronsUpDownIcon } from 'lucide-react';
import { Table, TableBody, TableCaption, TableCell, TableHead, TableHeader, TableRow } from '~/components/baseui/table';
import { Button } from '~/components/baseui/button';
import { SearchField } from './fields';

export type DataTableColumn<Row> = { id: string; label: string; value: (row: Row) => string | number };
type DataTableLabels = { caption: string; search: string; clear: string; empty: string; previous: string; next: string; page: string };
type DataTableProps<Row extends { id: string }> = {
  rows: readonly Row[];
  columns: readonly DataTableColumn<Row>[];
  labels: DataTableLabels;
  pageSize: number;
  locale: string;
};
type Sort = { id: string; direction: 'ascending' | 'descending' };

function SortHeading({ label, direction, onSort }: { label: string; direction: Sort['direction'] | undefined; onSort: () => void }): ReactNode {
  const Icon = direction === 'ascending' ? ArrowUpIcon : direction === 'descending' ? ArrowDownIcon : ChevronsUpDownIcon;
  return (
    <TableHead scope="col" aria-sort={direction}>
      <Button type="button" size="small" variant="ghost" onClick={onSort} className="-ms-2 gap-1.5 px-2 text-current">
        {label}
        <Icon aria-hidden="true" className="text-muted-foreground" />
      </Button>
    </TableHead>
  );
}

export function DataTable<Row extends { id: string }>({ rows, columns, labels, pageSize, locale }: DataTableProps<Row>): ReactNode {
  const [sort, setSort] = useState<Sort>();
  const [query, setQuery] = useState<string>('');
  const [page, setPage] = useState<number>(0);
  const term: string = query.trim().toLocaleLowerCase(locale);
  const matchingRows: readonly Row[] = term ? rows.filter((row) => columns.some((column) => String(column.value(row)).toLocaleLowerCase(locale).includes(term))) : rows;
  const sortColumn: DataTableColumn<Row> | undefined = columns.find((column) => column.id === sort?.id);
  const collator: Intl.Collator = new Intl.Collator(locale, { numeric: true, sensitivity: 'base' });
  const orderedRows: readonly Row[] =
    sort && sortColumn
      ? matchingRows.toSorted((left, right) => {
          const result: number = collator.compare(String(sortColumn.value(left)), String(sortColumn.value(right)));
          return sort.direction === 'ascending' ? result : -result;
        })
      : matchingRows;
  const limit: number = Number.isFinite(pageSize) ? Math.max(1, Math.floor(pageSize)) : 1;
  const pageCount: number = Math.max(1, Math.ceil(orderedRows.length / limit));
  const currentPage: number = Math.min(page, pageCount - 1);
  const visibleRows: Row[] = orderedRows.slice(currentPage * limit, (currentPage + 1) * limit);

  function changeSort(id: string): void {
    setSort((previous) => {
      if (previous?.id !== id) return { id, direction: 'ascending' };
      if (previous.direction === 'ascending') return { id, direction: 'descending' };
      return undefined;
    });
    setPage(0);
  }

  return (
    <div className="min-w-0 space-y-3">
      <SearchField
        value={query}
        onValueChange={(next) => {
          setQuery(next);
          setPage(0);
        }}
        clearLabel={labels.clear}
        aria-label={labels.search}
        placeholder={labels.search}
      />
      <Table>
        <TableCaption className="sr-only">{labels.caption}</TableCaption>
        <TableHeader>
          <TableRow>
            {columns.map((column) => (
              <SortHeading key={column.id} label={column.label} direction={sort?.id === column.id ? sort.direction : undefined} onSort={() => changeSort(column.id)} />
            ))}
          </TableRow>
        </TableHeader>
        <TableBody>
          {visibleRows.map((row) => (
            <TableRow key={row.id}>
              {columns.map((column) => (
                <TableCell key={column.id}>{column.value(row)}</TableCell>
              ))}
            </TableRow>
          ))}
          {visibleRows.length === 0 && (
            <TableRow>
              <TableCell colSpan={Math.max(columns.length, 1)} className="text-muted-foreground h-20 text-center">
                {labels.empty}
              </TableCell>
            </TableRow>
          )}
        </TableBody>
      </Table>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span role="status" className="text-muted-foreground text-xs tabular-nums">
          {labels.page} {currentPage + 1} / {pageCount}
        </span>
        <div className="flex gap-2">
          <Button type="button" variant="outline" size="small" disabled={currentPage === 0} onClick={() => setPage(currentPage - 1)}>
            {labels.previous}
          </Button>
          <Button type="button" variant="outline" size="small" disabled={currentPage === pageCount - 1} onClick={() => setPage(currentPage + 1)}>
            {labels.next}
          </Button>
        </div>
      </div>
    </div>
  );
}
