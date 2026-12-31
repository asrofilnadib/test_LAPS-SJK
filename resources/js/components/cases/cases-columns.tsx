import {
    CaseNotesCell,
    CaseNumberCell,
    CasePicCell,
    CaseSaveCell,
    CaseStageBadgeCell,
    CaseStageSelectCell,
    CaseTitleCell,
} from '@/components/cases/case-table-cells';
import { DataTableColumnHeader } from '@/components/ui/data-table-column-header';
import type { LegalCaseRow } from '@/types/cases';
import type { ColumnDef } from '@tanstack/react-table';

export const casesColumns: ColumnDef<LegalCaseRow>[] = [
    {
        accessorKey: 'case_number',
        header: ({ column }) => (
            <DataTableColumnHeader column={column} title="No." />
        ),
        cell: ({ row }) => <CaseNumberCell legalCase={row.original} />,
    },
    {
        accessorKey: 'title',
        header: ({ column }) => (
            <DataTableColumnHeader column={column} title="Judul / Para Pihak" />
        ),
        cell: ({ row }) => <CaseTitleCell legalCase={row.original} />,
    },
    {
        accessorKey: 'stage_label',
        header: ({ column }) => (
            <DataTableColumnHeader column={column} title="Tahap" />
        ),
        cell: ({ row }) => <CaseStageBadgeCell legalCase={row.original} />,
    },
    {
        id: 'stage_select',
        enableSorting: false,
        header: 'Ubah tahap',
        cell: () => <CaseStageSelectCell />,
    },
    {
        accessorKey: 'pic',
        header: ({ column }) => (
            <DataTableColumnHeader column={column} title="PIC" />
        ),
        cell: () => <CasePicCell />,
    },
    {
        id: 'notes',
        enableSorting: false,
        header: 'Catatan',
        cell: () => <CaseNotesCell />,
    },
    {
        id: 'actions',
        enableSorting: false,
        header: () => <span className="block text-center">Aksi</span>,
        cell: () => <CaseSaveCell />,
    },
];