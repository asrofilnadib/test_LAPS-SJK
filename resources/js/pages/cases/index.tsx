import { update as updateLegalCase } from '@/actions/App/Http/Controllers/Api/LegalCaseController';
import { CaseCrudDialog } from '@/components/cases/case-crud-dialog';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { ScrollArea } from '@/components/ui/scroll-area';
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select';
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from '@/components/ui/table';
import { cn } from '@/lib/utils';
import type { CasesIndexPageProps, LegalCaseRow } from '@/types/cases';
import { Head, useForm, usePage } from '@inertiajs/react';
import { CheckCircle2Icon } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';

const pageContainerClass =
    'mx-auto w-full max-w-[min(100%,90rem)] px-4 sm:px-6 lg:px-8';

function stageBadgeClass(stage: string): string {
    const map: Record<string, string> = {
        registration: 'border-slate-200 bg-slate-50 text-slate-800',
        mediation: 'border-sky-200 bg-sky-50 text-sky-900',
        adjudication: 'border-amber-200 bg-amber-50 text-amber-900',
        decision: 'border-violet-200 bg-violet-50 text-violet-900',
        completed: 'border-emerald-200 bg-emerald-50 text-emerald-900',
    };

    return map[stage] ?? '';
}

function FieldError({ message }: { message?: string }) {
    if (!message) {
        return null;
    }

    return <p className="mt-0.5 text-[11px] text-destructive">{message}</p>;
}

type CaseRowFormProps = {
    legalCase: LegalCaseRow;
    onSelect: () => void;
    isSelected: boolean;
};

function CaseRowForm({ legalCase, onSelect, isSelected }: CaseRowFormProps) {
    const form = useForm({
        stage: legalCase.stage,
        pic: legalCase.pic,
        notes: '',
    });

    const stageWillChange = form.data.stage !== legalCase.stage;

    useEffect(() => {
        form.setData((data) => ({
            ...data,
            stage: legalCase.stage,
            pic: legalCase.pic,
        }));
    }, [legalCase.stage, legalCase.pic]);

    const submit = (event: React.FormEvent) => {
        event.preventDefault();
        form.patch(updateLegalCase.url(legalCase.id), {
            preserveScroll: true,
            onSuccess: () => form.setData('notes', ''),
        });
    };

    const stopRowClick = (event: React.MouseEvent) => {
        event.stopPropagation();
    };

    return (
        <TableRow
            className={cn('cursor-pointer', isSelected && 'bg-accent/60')}
            onClick={onSelect}
        >
            <TableCell className="px-3 py-2.5 font-mono text-xs font-medium">
                {legalCase.case_number}
            </TableCell>
            <TableCell className="px-3 py-2.5 whitespace-normal">
                <span className="line-clamp-2 text-sm leading-snug">
                    {legalCase.title}
                </span>
            </TableCell>
            <TableCell className="px-3 py-2.5">
                <Badge
                    variant="outline"
                    className={cn(
                        'h-5 max-w-full truncate text-[11px]',
                        stageBadgeClass(legalCase.stage),
                    )}
                >
                    {legalCase.stage_label}
                </Badge>
            </TableCell>
            <TableCell className="px-3 py-2.5" onClick={stopRowClick}>
                <Select
                    value={form.data.stage}
                    onValueChange={(value) => {
                        if (value !== null) {
                            form.setData('stage', String(value));
                        }
                    }}
                >
                    <SelectTrigger
                        className="h-8 w-full min-w-0"
                        size="sm"
                        aria-invalid={!!form.errors.stage}
                    >
                        <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                        {legalCase.allowed_stages.map((option) => (
                            <SelectItem key={option.value} value={option.value}>
                                {option.label}
                            </SelectItem>
                        ))}
                    </SelectContent>
                </Select>
                <FieldError message={form.errors.stage} />
            </TableCell>
            <TableCell className="px-3 py-2.5" onClick={stopRowClick}>
                <Input
                    value={form.data.pic}
                    onChange={(e) => form.setData('pic', e.target.value)}
                    className="h-8 min-w-0"
                    aria-invalid={!!form.errors.pic}
                />
                <FieldError message={form.errors.pic} />
            </TableCell>
            <TableCell
                className="px-3 py-2.5 whitespace-normal"
                onClick={stopRowClick}
            >
                <Input
                    value={form.data.notes}
                    onChange={(e) => form.setData('notes', e.target.value)}
                    placeholder={stageWillChange ? 'Catatan wajib' : 'Opsional'}
                    className="h-8 min-w-0"
                    aria-invalid={!!form.errors.notes}
                />
                <FieldError message={form.errors.notes} />
            </TableCell>
            <TableCell
                className="px-2 py-2.5 text-center align-middle"
                onClick={stopRowClick}
            >
                <div className="flex justify-center">
                    <Button
                        type="button"
                        size="sm"
                        variant="secondary"
                        className="h-8 min-w-16 px-3 text-xs font-medium"
                        onClick={submit}
                        disabled={form.processing}
                    >
                        {form.processing ? '…' : 'Simpan'}
                    </Button>
                </div>
            </TableCell>
        </TableRow>
    );
}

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
    const { cases, flash } = usePage<CasesIndexPageProps>().props;
    const [selectedId, setSelectedId] = useState<number | null>(
        cases[0]?.id ?? null,
    );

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

                {flash.success && (
                    <div className={cn(pageContainerClass, 'pt-3')}>
                        <Alert className="border-emerald-200 bg-emerald-50 py-2 text-emerald-950">
                            <CheckCircle2Icon className="size-4 text-emerald-600" />
                            <AlertDescription className="text-sm">
                                {flash.success}
                            </AlertDescription>
                        </Alert>
                    </div>
                )}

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
                                    Klik baris untuk riwayat di sisi kanan.
                                </CardDescription>
                            </div>
                            <CaseCrudDialog
                                cases={cases}
                                selectedCaseId={selectedId}
                            />
                        </CardHeader>
                        <CardContent className="p-0">
                            <Table className="table-fixed">
                                <TableHeader>
                                    <TableRow>
                                        <TableHead className="w-[6.75rem] px-3 text-xs">
                                            No.
                                        </TableHead>
                                        <TableHead className="min-w-[12rem] px-3 text-xs">
                                            Judul / Para Pihak
                                        </TableHead>
                                        <TableHead className="w-[6.25rem] px-3 text-xs">
                                            Tahap
                                        </TableHead>
                                        <TableHead className="w-[8.5rem] px-3 text-xs">
                                            Ubah tahap
                                        </TableHead>
                                        <TableHead className="w-[7.5rem] px-3 text-xs">
                                            PIC
                                        </TableHead>
                                        <TableHead className="px-3 text-xs">
                                            Catatan
                                        </TableHead>
                                        <TableHead className="w-[5.25rem] px-2 text-center text-xs">
                                            Aksi
                                        </TableHead>
                                    </TableRow>
                                </TableHeader>
                                <TableBody>
                                    {cases.map((legalCase) => (
                                        <CaseRowForm
                                            key={legalCase.id}
                                            legalCase={legalCase}
                                            isSelected={
                                                selectedId === legalCase.id
                                            }
                                            onSelect={() =>
                                                setSelectedId(legalCase.id)
                                            }
                                        />
                                    ))}
                                </TableBody>
                            </Table>
                            {cases.length === 0 && (
                                <p className="px-4 py-8 text-center text-sm text-muted-foreground">
                                    Belum ada perkara. Jalankan{' '}
                                    <code className="rounded bg-muted px-1 py-0.5 text-xs">
                                        php artisan db:seed
                                    </code>
                                    .
                                </p>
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