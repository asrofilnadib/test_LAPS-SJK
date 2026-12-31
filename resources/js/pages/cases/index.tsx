import { CaseCrudDialog } from '@/components/cases/case-crud-dialog';
import { CasesDataTable } from '@/components/cases/cases-data-table';
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from '@/components/ui/card';
import { ScrollArea } from '@/components/ui/scroll-area';
import { cn } from '@/lib/utils';
import type { CasesIndexPageProps, LegalCaseRow } from '@/types/cases';
import { Head, usePage } from '@inertiajs/react';
import { useEffect, useMemo, useState } from 'react';

const pageContainerClass =
    'mx-auto w-full max-w-[min(100%,90rem)] px-4 sm:px-6 lg:px-8';

function HistoryPanel({
    selectedCase,
}: {
    selectedCase: LegalCaseRow | null;
}) {
    return (
        <Card className="flex h-full flex-col lg:max-h-[calc(100vh-11rem)]">
            <CardHeader className="gap-0 border-b px-3 py-2.5">
                <CardTitle className="text-sm font-medium">
                    Riwayat
                    {selectedCase && (
                        <span className="ml-1.5 font-mono text-xs font-normal text-muted-foreground">
                            {selectedCase.case_number}
                        </span>
                    )}
                </CardTitle>
                {!selectedCase && (
                    <CardDescription className="text-xs">
                        Pilih baris di tabel.
                    </CardDescription>
                )}
            </CardHeader>
            <CardContent className="min-h-0 flex-1 p-0">
                <ScrollArea className="h-full max-h-80 lg:max-h-none">
                    <div className="space-y-2 p-2">
                        {!selectedCase && (
                            <p className="px-1 py-2 text-xs text-muted-foreground">
                                Belum ada perkara dipilih.
                            </p>
                        )}
                        {selectedCase?.histories.length === 0 && (
                            <p className="px-1 py-2 text-xs text-muted-foreground">
                                Belum ada perubahan tahap.
                            </p>
                        )}
                        {selectedCase?.histories.map((entry) => (
                            <div
                                key={entry.id}
                                className="rounded-md border border-border/80 bg-muted/20 px-2 py-1.5"
                            >
                                <p className="text-xs leading-tight font-medium">
                                    {entry.from_stage_label}
                                    <span className="mx-1 text-muted-foreground">
                                        →
                                    </span>
                                    {entry.to_stage_label}
                                </p>
                                <p className="mt-0.5 line-clamp-2 text-[11px] leading-snug text-muted-foreground">
                                    {entry.notes}
                                </p>
                                {entry.created_at && (
                                    <time
                                        className="mt-1 block text-[10px] text-muted-foreground/80"
                                        dateTime={entry.created_at}
                                    >
                                        {new Date(entry.created_at).toLocaleString(
                                            'id-ID',
                                            {
                                                dateStyle: 'short',
                                                timeStyle: 'short',
                                            },
                                        )}
                                    </time>
                                )}
                            </div>
                        ))}
                    </div>
                </ScrollArea>
            </CardContent>
        </Card>
    );
}

export default function CasesIndex() {
    const { cases } = usePage<CasesIndexPageProps>().props;
    const [selectedId, setSelectedId] = useState<number | null>(
        cases[0]?.id ?? null,
    );

    useEffect(() => {
        if (selectedId === null) {
            return;
        }

        if (!cases.some((legalCase) => legalCase.id === selectedId)) {
            setSelectedId(cases[0]?.id ?? null);
        }
    }, [cases, selectedId]);

    const selectedCase = useMemo(
        () => cases.find((c) => c.id === selectedId) ?? null,
        [cases, selectedId],
    );

    return (
        <>
            <Head title="Manajemen Perkara" />
            <div className="min-h-screen bg-muted/40">
                <header className="border-b bg-background">
                    <div
                        className={cn(
                            pageContainerClass,
                            'flex flex-col gap-1 py-5',
                        )}
                    >
                        <p className="text-xs font-semibold tracking-widest text-primary uppercase">
                            LAPS SJK
                        </p>
                        <h1 className="text-xl font-semibold tracking-tight sm:text-2xl">
                            Mini App — Manajemen Perkara
                        </h1>
                        <p className="max-w-3xl text-sm text-muted-foreground">
                            Kelola tahap perkara, PIC, dan riwayat perubahan
                            status. Tahap hanya boleh maju berurutan.
                        </p>
                    </div>
                </header>

                <main
                    className={cn(
                        pageContainerClass,
                        'grid gap-4 py-5 lg:grid-cols-[minmax(0,1fr)_15.5rem] lg:items-start',
                    )}
                >
                    <Card className="min-w-0">
                        <CardHeader className="flex flex-row items-start justify-between gap-3 space-y-0 border-b px-4 py-3">
                            <div className="min-w-0 space-y-1">
                                <CardTitle className="text-base">
                                    Daftar Perkara
                                </CardTitle>
                                <CardDescription className="text-xs">
                                    Data table dengan sort, filter, dan
                                    paginasi. Klik baris untuk riwayat.
                                </CardDescription>
                            </div>
                            <CaseCrudDialog
                                cases={cases}
                                selectedCaseId={selectedId}
                            />
                        </CardHeader>
                        <CardContent className="p-0">
                            {cases.length === 0 ? (
                                <p className="px-4 py-8 text-center text-sm text-muted-foreground">
                                    Belum ada perkara. Jalankan{' '}
                                    <code className="rounded bg-muted px-1 py-0.5 text-xs">
                                        php artisan db:seed
                                    </code>
                                    .
                                </p>
                            ) : (
                                <CasesDataTable
                                    data={cases}
                                    selectedId={selectedId}
                                    onSelectRow={setSelectedId}
                                />
                            )}
                        </CardContent>
                    </Card>

                    <div className="min-w-0 lg:sticky lg:top-4">
                        <HistoryPanel selectedCase={selectedCase} />
                    </div>
                </main>
            </div>
        </>
    );
}