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

    return <p className="mt-1 text-xs text-destructive">{message}</p>;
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
        form.patch(`/legal-cases/${legalCase.id}`, {
            preserveScroll: true,
            onSuccess: () => form.setData('notes', ''),
        });
    };

  const stopRowClick = (event: React.MouseEvent) => {
        event.stopPropagation();
    };

    return (
        <TableRow
            className={cn(
                'cursor-pointer',
                isSelected && 'bg-accent/60',
            )}
            onClick={onSelect}
        >
            <TableCell className="font-mono text-sm font-medium">
                {legalCase.case_number}
            </TableCell>
            <TableCell className="max-w-xs">
                <span className="line-clamp-2 text-sm">{legalCase.title}</span>
            </TableCell>
            <TableCell>
                <Badge
                    variant="outline"
                    className={cn(stageBadgeClass(legalCase.stage))}
                >
                    {legalCase.stage_label}
                </Badge>
            </TableCell>
            <TableCell onClick={stopRowClick}>
                <Select
                    value={form.data.stage}
                    onValueChange={(value) => {
                        if (value !== null) {
                            form.setData('stage', String(value));
                        }
                    }}
                >
                    <SelectTrigger
                        className="w-full min-w-[9rem]"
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
            <TableCell onClick={stopRowClick}>
                <Input
                    value={form.data.pic}
                    onChange={(e) => form.setData('pic', e.target.value)}
                    className="min-w-[8rem]"
                    aria-invalid={!!form.errors.pic}
                />
                <FieldError message={form.errors.pic} />
            </TableCell>
            <TableCell onClick={stopRowClick}>
                <Input
                    value={form.data.notes}
                    onChange={(e) => form.setData('notes', e.target.value)}
                    placeholder={
                        stageWillChange
                            ? 'Catatan wajib'
                            : 'Opsional jika hanya ubah PIC'
                    }
                    className="min-w-[10rem]"
                    aria-invalid={!!form.errors.notes}
                />
                <FieldError message={form.errors.notes} />
            </TableCell>
            <TableCell className="text-right" onClick={stopRowClick}>
                <Button
                    type="button"
                    size="sm"
                    onClick={submit}
                    disabled={form.processing}
                >
                    {form.processing ? 'Menyimpan…' : 'Simpan'}
                </Button>
            </TableCell>
        </TableRow>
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
                    <div className="mx-auto flex max-w-7xl flex-col gap-1 px-4 py-6 sm:px-6 lg:px-8">
                        <p className="text-xs font-semibold tracking-widest text-primary uppercase">
                            LAPS SJK
                        </p>
                        <h1 className="text-2xl font-semibold tracking-tight">
                            Mini App — Manajemen Perkara
                        </h1>
                        <p className="max-w-2xl text-sm text-muted-foreground">
                            Kelola tahap perkara, PIC, dan riwayat perubahan status dalam
                            satu halaman. Tahap hanya boleh maju berurutan (tidak boleh
                            dilewati).
                        </p>
                    </div>
                </header>

                {flash.success && (
                    <div className="mx-auto max-w-7xl px-4 pt-4 sm:px-6 lg:px-8">
                        <Alert className="border-emerald-200 bg-emerald-50 text-emerald-950">
                            <CheckCircle2Icon className="text-emerald-600" />
                            <AlertDescription>{flash.success}</AlertDescription>
                        </Alert>
                    </div>
                )}

                <main className="mx-auto max-w-7xl gap-6 px-4 py-6 sm:px-6 lg:flex lg:px-8">
                    <Card className="min-w-0 flex-1">
                        <CardHeader className="border-b">
                            <CardTitle>Daftar Perkara</CardTitle>
                            <CardDescription>
                                Pilih baris untuk melihat riwayat di panel kanan.
                            </CardDescription>
                        </CardHeader>
                        <CardContent className="p-0">
                            <Table>
                                <TableHeader>
                                    <TableRow>
                                        <TableHead>No. Perkara</TableHead>
                                        <TableHead>Judul / Para Pihak</TableHead>
                                        <TableHead>Tahap saat ini</TableHead>
                                        <TableHead>Ubah ke tahap</TableHead>
                                        <TableHead>PIC</TableHead>
                                        <TableHead>Catatan</TableHead>
                                        <TableHead className="w-[5.5rem]" />
                                    </TableRow>
                                </TableHeader>
                                <TableBody>
                                    {cases.map((legalCase) => (
                                        <CaseRowForm
                                            key={legalCase.id}
                                            legalCase={legalCase}
                                            isSelected={selectedId === legalCase.id}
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

                    <Card className="mt-6 w-full shrink-0 lg:mt-0 lg:w-96">
                        <CardHeader className="border-b">
                            <CardTitle>Riwayat perubahan</CardTitle>
                            {selectedCase ? (
                                <CardDescription className="font-mono text-xs">
                                    {selectedCase.case_number}
                                </CardDescription>
                            ) : (
                                <CardDescription>
                                    Pilih perkara dari tabel.
                                </CardDescription>
                            )}
                        </CardHeader>
                        <CardContent className="p-0">
                            <ScrollArea className="h-[32rem] p-4">
                                <div className="space-y-3">
                                    {!selectedCase && (
                                        <p className="text-sm text-muted-foreground">
                                            Pilih baris perkara untuk melihat riwayat.
                                        </p>
                                    )}
                                    {selectedCase?.histories.length === 0 && (
                                        <p className="text-sm text-muted-foreground">
                                            Belum ada perubahan tahap tercatat.
                                        </p>
                                    )}
                                    {selectedCase?.histories.map((entry) => (
                                        <Card
                                            key={entry.id}
                                            size="sm"
                                            className="bg-muted/30"
                                        >
                                            <CardHeader className="gap-1 px-3 py-3">
                                                <CardTitle className="text-sm font-medium">
                                                    {entry.from_stage_label}{' '}
                                                    <span className="text-muted-foreground">
                                                        →
                                                    </span>{' '}
                                                    {entry.to_stage_label}
                                                </CardTitle>
                                                <CardDescription className="text-foreground/80">
                                                    {entry.notes}
                                                </CardDescription>
                                                {entry.created_at && (
                                                    <time
                                                        className="text-xs text-muted-foreground"
                                                        dateTime={entry.created_at}
                                                    >
                                                        {new Date(
                                                            entry.created_at,
                                                        ).toLocaleString('id-ID')}
                                                    </time>
                                                )}
                                            </CardHeader>
                                        </Card>
                                    ))}
                                </div>
                            </ScrollArea>
                        </CardContent>
                    </Card>
                </main>
            </div>
        </>
    );
}