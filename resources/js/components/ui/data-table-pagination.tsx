import { Button } from '@/components/ui/button';
import type { Table } from '@tanstack/react-table';
import {
    ChevronLeftIcon,
    ChevronRightIcon,
    ChevronsLeftIcon,
    ChevronsRightIcon,
} from 'lucide-react';

type DataTablePaginationProps<TData> = {
    table: Table<TData>;
};

export function DataTablePagination<TData>({
    table,
}: DataTablePaginationProps<TData>) {
    const pageCount = table.getPageCount();
    const pageIndex = table.getState().pagination.pageIndex;

    return (
        <div className="flex flex-col gap-2 px-4 py-3 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-xs text-muted-foreground">
                {table.getFilteredRowModel().rows.length} perkara
                {table.getFilteredRowModel().rows.length !==
                    table.getCoreRowModel().rows.length &&
                    ` (difilter dari ${table.getCoreRowModel().rows.length})`}
            </p>
            <div className="flex items-center gap-1.5">
                <Button
                    type="button"
                    variant="outline"
                    size="icon-sm"
                    onClick={() => table.setPageIndex(0)}
                    disabled={!table.getCanPreviousPage()}
                >
                    <ChevronsLeftIcon className="size-4" />
                </Button>
                <Button
                    type="button"
                    variant="outline"
                    size="icon-sm"
                    onClick={() => table.previousPage()}
                    disabled={!table.getCanPreviousPage()}
                >
                    <ChevronLeftIcon className="size-4" />
                </Button>
                <span className="min-w-[5rem] text-center text-xs text-muted-foreground">
                    {pageCount === 0 ? 0 : pageIndex + 1} / {pageCount || 1}
                </span>
                <Button
                    type="button"
                    variant="outline"
                    size="icon-sm"
                    onClick={() => table.nextPage()}
                    disabled={!table.getCanNextPage()}
                >
                    <ChevronRightIcon className="size-4" />
                </Button>
                <Button
                    type="button"
                    variant="outline"
                    size="icon-sm"
                    onClick={() => table.setPageIndex(pageCount - 1)}
                    disabled={!table.getCanNextPage()}
                >
                    <ChevronsRightIcon className="size-4" />
                </Button>
            </div>
        </div>
    );
}