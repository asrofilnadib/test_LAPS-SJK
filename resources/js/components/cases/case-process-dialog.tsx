import { Badge } from '@/components/ui/badge';
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
} from '@/components/ui/dialog';
import {
    CASE_PIPELINE,
    arrivalForStage,
    stageBadgeClass,
    stepStatus,
} from '@/lib/case-pipeline';
import { cn } from '@/lib/utils';
import type { LegalCaseRow } from '@/types/cases';
import { CheckIcon, CircleDotIcon } from 'lucide-react';

type CaseProcessDialogProps = {
    legalCase: LegalCaseRow | null;
    open: boolean;
    onOpenChange: (open: boolean) => void;
};

function formatWhen(iso: string | null): string {
    if (!iso) {
        return '';
    }

    return new Date(iso).toLocaleString('id-ID', {
        dateStyle: 'medium',
        timeStyle: 'short',
    });
}

export function CaseProcessDialog({
    legalCase,
    open,
    onOpenChange,
}: CaseProcessDialogProps) {
    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent
                overlayClassName="bg-black/40"
                className="z-[60] max-h-[min(90dvh,42rem)] overflow-y-auto bg-background p-5 shadow-xl sm:max-w-lg"
            >
                <DialogHeader>
                    <DialogTitle className="font-mono text-base tracking-tight">
                        {legalCase?.case_number ?? 'Proses perkara'}
                    </DialogTitle>
                    <DialogDescription>
                        {legalCase
                            ? legalCase.title
                            : 'Pilih nomor perkara di tabel.'}
                    </DialogDescription>
                </DialogHeader>

                {legalCase && (
                    <div className="space-y-4">
                        <div className="flex flex-wrap items-center gap-2">
                            <Badge
                                variant="outline"
                                className={cn(
                                    'h-5 text-[11px]',
                                    stageBadgeClass(legalCase.stage),
                                )}
                            >
                                {legalCase.stage_label}
                            </Badge>
                            <p className="text-xs text-muted-foreground">
                                PIC {legalCase.pic}
                            </p>
                        </div>

                        <ol className="relative m-0 list-none p-0">
                            {CASE_PIPELINE.map((step, index) => {
                                const status = stepStatus(
                                    step.value,
                                    legalCase.stage,
                                );
                                const arrival = arrivalForStage(
                                    legalCase.histories,
                                    step.value,
                                );
                                const isLast =
                                    index === CASE_PIPELINE.length - 1;

                                return (
                                    <li
                                        key={step.value}
                                        className="relative flex gap-3 pb-5 last:pb-0"
                                    >
                                        {!isLast && (
                                            <span
                                                aria-hidden
                                                className={cn(
                                                    'absolute top-7 bottom-0 left-[11px] w-px',
                                                    status === 'upcoming'
                                                        ? 'bg-border'
                                                        : 'bg-foreground/40',
                                                )}
                                            />
                                        )}

                                        <span
                                            className={cn(
                                                'relative z-10 mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full border',
                                                status === 'done' &&
                                                    'border-foreground bg-foreground text-background',
                                                status === 'current' &&
                                                    'border-foreground bg-background text-foreground ring-4 ring-foreground/10',
                                                status === 'upcoming' &&
                                                    'border-border bg-muted text-muted-foreground',
                                            )}
                                        >
                                            {status === 'done' ? (
                                                <CheckIcon className="size-3.5" />
                                            ) : status === 'current' ? (
                                                <CircleDotIcon className="size-3.5" />
                                            ) : (
                                                <span className="size-1.5 rounded-full bg-muted-foreground/40" />
                                            )}
                                        </span>

                                        <div className="min-w-0 flex-1">
                                            <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
                                                <p className="text-sm font-medium">
                                                    {step.label}
                                                </p>
                                                <p className="text-[11px] text-muted-foreground">
                                                    {status === 'done' &&
                                                        'Selesai dilalui'}
                                                    {status === 'current' &&
                                                        (legalCase.stage ===
                                                        'completed'
                                                            ? 'Tahap akhir'
                                                            : 'Tahap saat ini')}
                                                    {status === 'upcoming' &&
                                                        'Belum dilalui'}
                                                </p>
                                            </div>

                                            {step.value === 'registration' &&
                                                !arrival &&
                                                status !== 'upcoming' && (
                                                    <p className="mt-1 text-xs text-muted-foreground">
                                                        Perkara didaftarkan
                                                        pada tahap awal
                                                        Registrasi.
                                                    </p>
                                                )}

                                            {arrival && (
                                                <div className="mt-1.5 rounded-lg border bg-muted/30 px-2.5 py-2">
                                                    <p className="text-xs leading-snug">
                                                        {arrival.notes ||
                                                            'Tanpa catatan.'}
                                                    </p>
                                                    {arrival.created_at && (
                                                        <time
                                                            className="mt-1 block text-[11px] text-muted-foreground"
                                                            dateTime={
                                                                arrival.created_at
                                                            }
                                                        >
                                                            {formatWhen(
                                                                arrival.created_at,
                                                            )}
                                                        </time>
                                                    )}
                                                </div>
                                            )}
                                        </div>
                                    </li>
                                );
                            })}
                        </ol>
                    </div>
                )}
            </DialogContent>
        </Dialog>
    );
}
