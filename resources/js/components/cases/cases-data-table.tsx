import { CaseRowFormProvider } from '@/components/cases/case-row-form-context';
import { casesColumns } from '@/components/cases/cases-columns';
import { DataTablePagination } from '@/components/ui/data-table-pagination';
import { Input } from '@/components/ui/input';
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from '@/components/ui/table';
import { cn } from '@/lib/utils';
import type { LegalCaseRow } from '@/types/cases';
import {
    flexRender,
    getCoreRowModel,
    getFilteredRowModel,
    getPaginationRowModel,
    getSortedRowModel,
    useReactTable,
    type ColumnFiltersState,
    type SortingState,
} from '@tanstack/react-table';
import { SearchIcon } from 'lucide-react';
import { useState } from 'react';

type CasesDataTableProps = {
    data: LegalCaseRow[];
    selectedId: number | null;
    onSelectRow: (id: number) => void;
};

export function CasesDataTable({
    data,
    selectedId,
    onSelectRow,
}: CasesDataTableProps) {
    const [sorting, setSorting] = useState<SortingState>([]);
    const [columnFilters, setColumnFilters] = useState<ColumnFiltersState>([]);
    const [globalFilter, setGlobalFilter] = useState('');

    const table = useReactTable({
        data,
        columns: casesColumns,
        state: {
            sorting,
            columnFilters,
            globalFilter,
        },
        initialState: {
            pagination: { pageSize: 10 },
        },
        onSortingChange: setSorting,
        onColumnFiltersChange: setColumnFilters,
        onGlobalFilterChange: setGlobalFilter,
        getCoreRowModel: getCoreRowModel(),
        getSortedRowModel: getSortedRowModel(),
        getFilteredRowModel: getFilteredRowModel(),
        getPaginationRowModel: getPaginationRowModel(),
        globalFilterFn: (row, _columnId, filterValue) => {
            const query = String(filterValue).toLowerCase().trim();
            if (!query) {
                return true;
            }

            const { case_number, title, pic, stage_label } = row.original;

            return [case_number, title, pic, stage_label].some((value) =>
                value.toLowerCase().includes(query),
            );
        },
    });

    return (
        <div className="space-y-0">
            <div className="flex items-center gap-2 border-b px-4 py-3">
                <div className="relative max-w-sm flex-1">
                    <SearchIcon className="pointer-events-none absolute top-1/2 left-2.5 size-4 -translate-y-1/2 text-muted-foreground" />
                    <Input
                        value={globalFilter}
                        onChange={(e) => setGlobalFilter(e.target.value)}
                        placeholder="Cari no., judul, PIC, tahap…"
                        className="h-9 pl-8"
                    />
                </div>
            </div>

            <Table>
                <TableHeader>
                    {table.getHeaderGroups().map((headerGroup) => (
                        <TableRow key={headerGroup.id}>
                            {headerGroup.headers.map((header) => (
                                <TableHead
                                    key={header.id}
                                    className="px-3 text-xs"
                                >
                                    {header.isPlaceholder
                                        ? null
                                        : flexRender(
                                              header.column.columnDef.header,
                                              header.getContext(),
                                          )}
                                </TableHead>
                            ))}
                        </TableRow>
                    ))}
                </TableHeader>
                <TableBody>
                    {table.getRowModel().rows.length === 0 ? (
                        <TableRow>
                            <TableCell
                                colSpan={casesColumns.length}
                                className="h-24 text-center text-sm text-muted-foreground"
                            >
                                Tidak ada perkara yang cocok.
                            </TableCell>
                        </TableRow>
                    ) : (
                        table.getRowModel().rows.map((row) => (
                            <CaseRowFormProvider
                                key={row.id}
                                legalCase={row.original}
                            >
                                <TableRow
                                    className={cn(
                                        'cursor-pointer',
                                        selectedId === row.original.id &&
                                            'bg-accent/60',
                                    )}
                                    onClick={() =>
                                        onSelectRow(row.original.id)
                                    }
                                >
                                    {row.getVisibleCells().map((cell) => (
                                        <TableCell
                                            key={cell.id}
                                            className="px-3 py-2.5 align-top whitespace-normal"
                                        >
                                            {flexRender(
                                                cell.column.columnDef.cell,
                                                cell.getContext(),
                                            )}
                                        </TableCell>
                                    ))}
                                </TableRow>
                            </CaseRowFormProvider>
                        ))
                    )}
                </TableBody>
            </Table>

            <DataTablePagination table={table} />
        </div>
    );
}