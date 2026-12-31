import { Head, useForm, usePage } from '@inertiajs/react';
import { useEffect, useMemo, useState } from 'react';
import type { CasesIndexPageProps, LegalCaseRow } from '@/types/cases';
import { cn } from '@/lib/utils';

function stageBadgeClass(stage: string): string {
    const map: Record<string, string> = {
        registration: 'bg-slate-100 text-slate-800 ring-slate-200',
        mediation: 'bg-sky-50 text-sky-900 ring-sky-200',
        adjudication: 'bg-amber-50 text-amber-900 ring-amber-200',
        decision: 'bg-violet-50 text-violet-900 ring-violet-200',
        completed: 'bg-emerald-50 text-emerald-900 ring-emerald-200',
    };

    return map[stage] ?? 'bg-gray-100 text-gray-800 ring-gray-200';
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

    return (
        <tr
            className={cn(
                'border-b border-slate-100 transition-colors',
                isSelected && 'bg-sky-50/60',
            )}
            onClick={onSelect}
        >
            <td className="whitespace-nowrap px-4 py-3 font-mono text-sm font-medium text-slate-900">
                {legalCase.case_number}
            </td>
            <td className="max-w-xs px-4 py-3 text-sm text-slate-700">
                <span className="line-clamp-2">{legalCase.title}</span>
            </td>
            <td className="px-4 py-3">
                <span
                    className={cn(
                        'inline-flex rounded-full px-2.5 py-0.5 text-xs font-medium ring-1 ring-inset',
                        stageBadgeClass(legalCase.stage),
                    )}
                >
                    {legalCase.stage_label}
                </span>
            </td>
            <td className="px-4 py-3" onClick={(e) => e.stopPropagation()}>
                <select
                    value={form.data.stage}
                    onChange={(e) => form.setData('stage', e.target.value)}
                    className="w-full min-w-[9rem] rounded-md border border-slate-200 bg-white px-2 py-1.5 text-sm text-slate-900 shadow-sm focus:border-sky-500 focus:outline-none focus:ring-2 focus:ring-sky-500/30"
                >
                    {legalCase.allowed_stages.map((option) => (
                        <option key={option.value} value={option.value}>
                            {option.label}
                        </option>
                    ))}
                </select>
                {form.errors.stage && (
                    <p className="mt-1 text-xs text-red-600">{form.errors.stage}</p>
                )}
            </td>
            <td className="px-4 py-3" onClick={(e) => e.stopPropagation()}>
                <input
                    type="text"
                    value={form.data.pic}
                    onChange={(e) => form.setData('pic', e.target.value)}
                    className="w-full min-w-[8rem] rounded-md border border-slate-200 px-2 py-1.5 text-sm shadow-sm focus:border-sky-500 focus:outline-none focus:ring-2 focus:ring-sky-500/30"
                />
                {form.errors.pic && (
                    <p className="mt-1 text-xs text-red-600">{form.errors.pic}</p>
                )}
            </td>
            <td className="px-4 py-3" onClick={(e) => e.stopPropagation()}>
                <input
                    type="text"
                    value={form.data.notes}
                    onChange={(e) => form.setData('notes', e.target.value)}
                    placeholder={
                        stageWillChange ? 'Catatan wajib' : 'Opsional jika hanya ubah PIC'
                    }
                    className="w-full min-w-[10rem] rounded-md border border-slate-200 px-2 py-1.5 text-sm shadow-sm focus:border-sky-500 focus:outline-none focus:ring-2 focus:ring-sky-500/30"
                />
                {form.errors.notes && (
                    <p className="mt-1 text-xs text-red-600">{form.errors.notes}</p>
                )}
            </td>
            <td className="px-4 py-3 text-right" onClick={(e) => e.stopPropagation()}>
                <button
                    type="button"
                    onClick={submit}
                    disabled={form.processing}
                    className="rounded-md bg-sky-700 px-3 py-1.5 text-sm font-medium text-white shadow-sm hover:bg-sky-800 disabled:opacity-60"
                >
                    {form.processing ? 'Menyimpan…' : 'Simpan'}
                </button>
            </td>
        </tr>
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
            <div className="min-h-screen bg-linear-to-b from-slate-50 to-slate-100">
                <header className="border-b border-slate-200 bg-white/90 backdrop-blur">
                    <div className="mx-auto flex max-w-7xl flex-col gap-1 px-4 py-6 sm:px-6 lg:px-8">
                        <p className="text-xs font-semibold tracking-widest text-sky-700 uppercase">
                            LAPS SJK
                        </p>
                        <h1 className="text-2xl font-semibold text-slate-900">
                            Mini App — Manajemen Perkara
                        </h1>
                        <p className="max-w-2xl text-sm text-slate-600">
                            Kelola tahap perkara, PIC, dan riwayat perubahan status dalam satu
                            halaman. Tahap hanya boleh maju berurutan (tidak boleh dilewati).
                        </p>
                    </div>
                </header>

                {flash.success && (
                    <div className="mx-auto max-w-7xl px-4 pt-4 sm:px-6 lg:px-8">
                        <MotionFlashMessage message={flash.success} />
                    </div>
                )}

                <main className="mx-auto max-w-7xl gap-6 px-4 py-6 sm:px-6 lg:flex lg:px-8">
                    <section className="min-w-0 flex-1 rounded-xl border border-slate-200 bg-white shadow-sm">
                        <div className="border-b border-slate-100 px-4 py-3">
                            <h2 className="text-sm font-semibold text-slate-900">
                                Daftar Perkara
                            </h2>
                        </div>
                        <div className="overflow-x-auto">
                            <table className="w-full text-left">
                                <thead className="bg-slate-50 text-xs font-semibold tracking-wide text-slate-500 uppercase">
                                    <tr>
                                        <th className="px-4 py-3">No. Perkara</th>
                                        <th className="px-4 py-3">Judul / Para Pihak</th>
                                        <th className="px-4 py-3">Tahap saat ini</th>
                                        <th className="px-4 py-3">Ubah ke tahap</th>
                                        <th className="px-4 py-3">PIC</th>
                                        <th className="px-4 py-3">Catatan</th>
                                        <th className="px-4 py-3" />
                                    </tr>
                                </thead>
                                <tbody>
                                    {cases.map((legalCase) => (
                                        <CaseRowForm
                                            key={legalCase.id}
                                            legalCase={legalCase}
                                            isSelected={selectedId === legalCase.id}
                                            onSelect={() => setSelectedId(legalCase.id)}
                                        />
                                    ))}
                                </tbody>
                            </table>
                            {cases.length === 0 && (
                                <p className="px-4 py-8 text-center text-sm text-slate-500">
                                    Belum ada perkara. Jalankan{' '}
                                    <code className="rounded bg-slate-100 px-1">php artisan db:seed</code>
                                    .
                                </p>
                            )}
                        </div>
                    </section>

                    <aside className="mt-6 w-full shrink-0 lg:mt-0 lg:w-96">
                        <div className="sticky top-6 rounded-xl border border-slate-200 bg-white shadow-sm">
                            <div className="border-b border-slate-100 px-4 py-3">
                                <h2 className="text-sm font-semibold text-slate-900">
                                    Riwayat perubahan
                                </h2>
                                {selectedCase && (
                                    <p className="mt-0.5 font-mono text-xs text-slate-500">
                                        {selectedCase.case_number}
                                    </p>
                                )}
                            </div>
                            <div className="max-h-[32rem] space-y-3 overflow-y-auto p-4">
                                {!selectedCase && (
                                    <p className="text-sm text-slate-500">
                                        Pilih baris perkara untuk melihat riwayat.
                                    </p>
                                )}
                                {selectedCase?.histories.length === 0 && (
                                    <p className="text-sm text-slate-500">
                                        Belum ada perubahan tahap tercatat.
                                    </p>
                                )}
                                {selectedCase?.histories.map((entry) => (
                                    <article
                                        key={entry.id}
                                        className="rounded-lg border border-slate-100 bg-slate-50/80 p-3 text-sm"
                                    >
                                        <p className="font-medium text-slate-900">
                                            {entry.from_stage_label}{' '}
                                            <span className="text-slate-400">→</span>{' '}
                                            {entry.to_stage_label}
                                        </p>
                                        <p className="mt-1 text-slate-600">{entry.notes}</p>
                                        {entry.created_at && (
                                            <time
                                                className="mt-2 block text-xs text-slate-400"
                                                dateTime={entry.created_at}
                                            >
                                                {new Date(entry.created_at).toLocaleString(
                                                    'id-ID',
                                                )}
                                            </time>
                                        )}
                                    </article>
                                ))}
                            </div>
                        </div>
                    </aside>
                </main>
            </div>
        </>
    );
}

function MotionFlashMessage({ message }: { message: string }) {
    return (
        <div
            role="status"
            className="rounded-lg border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-900"
        >
            {message}
        </div>
    );
}