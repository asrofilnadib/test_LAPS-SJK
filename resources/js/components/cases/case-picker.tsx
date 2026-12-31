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
                        className="h-8 w-full justify-between gap-2 px-2.5 font-normal"
                    />
                }
            >
                <span
                    className={cn(
                        'flex min-w-0 flex-1 items-center gap-1 overflow-hidden text-left text-sm',
                        !selected && 'text-muted-foreground',
                    )}
                    title={
                        selected
                            ? `${selected.case_number} — ${selected.title}`
                            : undefined
                    }
                >
                    {selected ? (
                        <>
                            <span className="shrink-0 font-mono text-xs font-medium">
                                {selected.case_number}
                            </span>
                            <span className="shrink-0 text-muted-foreground">
                                ·
                            </span>
                            <span className="min-w-0 truncate text-xs">
                                {selected.title}
                            </span>
                        </>
                    ) : (
                        <span className="truncate">{placeholder}</span>
                    )}
                </span>
                <ChevronDownIcon className="size-4 shrink-0 text-muted-foreground" />
            </DropdownMenuTrigger>
            <DropdownMenuContent
                align="start"
                className="w-(--anchor-width) min-w-[min(100vw-2rem,22rem)] p-0"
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
                <div className="max-h-56 overflow-y-auto p-1">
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
                                    className="flex flex-col items-start gap-0.5 py-1.5"
                                    onClick={() => {
                                        onChange(String(legalCase.id));
                                        setOpen(false);
                                        setQuery('');
                                    }}
                                >
                                    <span className="flex w-full items-center gap-2">
                                        <span className="font-mono text-xs font-medium">
                                            {legalCase.case_number}
                                        </span>
                                        {isSelected && (
                                            <CheckIcon className="ml-auto size-4 text-primary" />
                                        )}
                                    </span>
                                    <span className="line-clamp-2 text-left text-[11px] leading-snug text-muted-foreground">
                                        {legalCase.title}
                                    </span>
                                </DropdownMenuItem>
                            );
                        })
                    )}
                </div>
            </DropdownMenuContent>
        </DropdownMenu>
    );
}