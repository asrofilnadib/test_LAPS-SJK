import { Button } from '@/components/ui/button';
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { cn } from '@/lib/utils';
import type { Column } from '@tanstack/react-table';
import { ArrowDownIcon, ArrowUpIcon, ChevronsUpDownIcon } from 'lucide-react';

type DataTableColumnHeaderProps<TData, TValue> = {
    column: Column<TData, TValue>;
    title: string;
    className?: string;
};

export function DataTableColumnHeader<TData, TValue>({
    column,
    title,
    className,
}: DataTableColumnHeaderProps<TData, TValue>) {
    if (!column.getCanSort()) {
        return <span className={cn('text-xs', className)}>{title}</span>;
    }

    return (
        <div className={cn('flex items-center gap-1', className)}>
            <DropdownMenu>
                <DropdownMenuTrigger
                    render={
                        <Button
                            variant="ghost"
                            size="sm"
                            className="-ml-2 h-8 px-2 text-xs font-semibold data-[state=open]:bg-accent"
                        />
                    }
                >
                    <span>{title}</span>
                    {column.getIsSorted() === 'desc' ? (
                        <ArrowDownIcon className="size-3.5" />
                    ) : column.getIsSorted() === 'asc' ? (
                        <ArrowUpIcon className="size-3.5" />
                    ) : (
                        <ChevronsUpDownIcon className="size-3.5 text-muted-foreground" />
                    )}
                </DropdownMenuTrigger>
                <DropdownMenuContent align="start">
                    <DropdownMenuItem onClick={() => column.toggleSorting(false)}>
                        <ArrowUpIcon className="size-3.5" />
                        Naik
                    </DropdownMenuItem>
                    <DropdownMenuItem onClick={() => column.toggleSorting(true)}>
                        <ArrowDownIcon className="size-3.5" />
                        Turun
                    </DropdownMenuItem>
                </DropdownMenuContent>
            </DropdownMenu>
        </div>
    );
}