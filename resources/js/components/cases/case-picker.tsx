import { Button } from '@/components/ui/button';
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Input } from '@/components/ui/input';
import { cn } from '@/lib/utils';
import type { LegalCaseRow } from '@/types/cases';
import { CheckIcon, ChevronDownIcon, SearchIcon } from 'lucide-react';
import { useMemo, useState } from 'react';

type CasePickerProps = {
    id?: string;
    cases: LegalCaseRow[];
    value: string;
    onChange: (legalCaseId: string) => void;
    placeholder?: string;
};

function normalizeForSearch(input: string): string {
    return input.trim().toLowerCase();
}

function CasePickerRows({
    caseNumber,
    title,
}: {
    caseNumber: string;
    title: string;
}) {
    return (
        <div className="flex min-w-0 flex-col gap-0.5 text-left">
            <span className="font-mono text-xs leading-tight font-semibold tracking-tight text-foreground">
                {caseNumber}
            </span>
            <span className="line-clamp-2 text-[11px] leading-snug font-normal text-muted-foreground">
                {title}
            </span>
        </div>
    );
}

export function CasePicker({
    id,
    cases,
    value,
    onChange,
    placeholder = 'Pilih perkara',
}: CasePickerProps) {
    const [open, setOpen] = useState(false);
    const [query, setQuery] = useState('');

    const selected = useMemo(
        () => cases.find((legalCase) => String(legalCase.id) === value) ?? null,
        [cases, value],
    );

    const filteredCases = useMemo(() => {
        const needle = normalizeForSearch(query);
        if (needle === '') {
            return cases;
        }

        return cases.filter((legalCase) => {
            const haystack =
                `${legalCase.case_number} ${legalCase.title}`.toLowerCase();

            return haystack.includes(needle);
        });
    }, [cases, query]);

    const handleOpenChange = (nextOpen: boolean) => {
        setOpen(nextOpen);
        if (!nextOpen) {
            setQuery('');
        }
    };

    return (
        <DropdownMenu open={open} onOpenChange={handleOpenChange}>
            <DropdownMenuTrigger
                id={id}
                type="button"
                render={
                    <Button
                        type="button"
                        variant="outline"
                        className="h-auto min-h-9 w-full items-center justify-between gap-2 px-2.5 py-2 font-normal"
                    />
                }
            >
                <div className="min-w-0 flex-1 overflow-hidden text-left">
                    {selected ? (
                        <CasePickerRows
                            caseNumber={selected.case_number}
                            title={selected.title}
                        />
                    ) : (
                        <span className="text-sm text-muted-foreground">
                            {placeholder}
                        </span>
                    )}
                </div>
                <ChevronDownIcon className="size-4 shrink-0 self-center text-muted-foreground" />
            </DropdownMenuTrigger>
            <DropdownMenuContent
                align="start"
                side="bottom"
                sideOffset={6}
                className="z-[100] w-(--anchor-width) max-h-[min(16rem,var(--available-height))] min-w-[min(100vw-2rem,22rem)] overflow-hidden p-0"
            >
                <div
                    className="flex items-center gap-2 border-b border-border px-2 py-1.5"
                    onKeyDown={(event) => event.stopPropagation()}
                >
                    <SearchIcon className="size-4 shrink-0 text-muted-foreground" />
                    <Input
                        value={query}
                        onChange={(event) => setQuery(event.target.value)}
                        placeholder="Cari nomor atau judul…"
                        className="h-7 border-0 bg-transparent px-0 shadow-none focus-visible:ring-0"
                        autoFocus
                    />
                </div>
                <div className="max-h-[min(13rem,var(--available-height))] overflow-y-auto p-1">
                    {filteredCases.length === 0 ? (
                        <p className="px-2 py-3 text-center text-xs text-muted-foreground">
                            Tidak ada perkara yang cocok.
                        </p>
                    ) : (
                        filteredCases.map((legalCase) => {
                            const isSelected =
                                String(legalCase.id) === value;

                            return (
                                <DropdownMenuItem
                                    key={legalCase.id}
                                    className="relative flex items-start gap-2 py-2 pr-8"
                                    onClick={() => {
                                        onChange(String(legalCase.id));
                                        setOpen(false);
                                        setQuery('');
                                    }}
                                >
                                    <CasePickerRows
                                        caseNumber={legalCase.case_number}
                                        title={legalCase.title}
                                    />
                                    {isSelected && (
                                        <CheckIcon className="absolute top-2 right-2 size-4 text-primary" />
                                    )}
                                </DropdownMenuItem>
                            );
                        })
                    )}
                </div>
            </DropdownMenuContent>
        </DropdownMenu>
    );
}