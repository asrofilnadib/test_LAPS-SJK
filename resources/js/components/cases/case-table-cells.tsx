import { CaseProcessDialog } from '@/components/cases/case-process-dialog';
import { useCaseRowForm } from '@/components/cases/case-row-form-context';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select';
import { stageBadgeClass } from '@/lib/case-pipeline';
import { cn } from '@/lib/utils';
import type { LegalCaseRow } from '@/types/cases';
import { useState } from 'react';

function FieldError({ message }: { message?: string }) {
    if (!message) {
        return null;
    }

    return <p className="mt-0.5 text-[11px] text-destructive">{message}</p>;
}

export function CaseNumberCell({ legalCase }: { legalCase: LegalCaseRow }) {
    const [open, setOpen] = useState(false);

    return (
        <>
            <button
                type="button"
                className="rounded-sm font-mono text-xs font-medium text-left underline-offset-2 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                onClick={(event) => {
                    event.stopPropagation();
                    setOpen(true);
                }}
            >
                {legalCase.case_number}
            </button>
            <CaseProcessDialog
                legalCase={legalCase}
                open={open}
                onOpenChange={setOpen}
            />
        </>
    );
}

export function CaseTitleCell({ legalCase }: { legalCase: LegalCaseRow }) {
    return (
        <span className="line-clamp-2 text-sm leading-snug">
            {legalCase.title}
        </span>
    );
}

export function CaseStageBadgeCell({ legalCase }: { legalCase: LegalCaseRow }) {
    return (
        <Badge
            variant="outline"
            className={cn(
                'h-5 max-w-full truncate text-[11px]',
                stageBadgeClass(legalCase.stage),
            )}
        >
            {legalCase.stage_label}
        </Badge>
    );
}

export function CaseStageSelectCell() {
    const { form, legalCase, stopRowClick } = useCaseRowForm();
    const isCompleted = legalCase.stage === 'completed';

    return (
        <div onClick={stopRowClick} role="presentation">
            <Select
                value={form.data.stage}
                disabled={isCompleted}
                onValueChange={(value) => {
                    if (value !== null) {
                        form.setData('stage', String(value));
                    }
                }}
            >
                <SelectTrigger
                    className="h-8 w-full min-w-[8rem]"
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
        </div>
    );
}

export function CasePicCell() {
    const { form, legalCase, stopRowClick } = useCaseRowForm();
    const isCompleted = legalCase.stage === 'completed';

    return (
        <div onClick={stopRowClick} role="presentation">
            <Input
                value={form.data.pic}
                onChange={(e) => form.setData('pic', e.target.value)}
                className="h-8 min-w-[7rem]"
                disabled={isCompleted}
                aria-invalid={!!form.errors.pic}
            />
            <FieldError message={form.errors.pic} />
        </div>
    );
}

export function CaseNotesCell() {
    const { form, legalCase, stageWillChange, stopRowClick } =
        useCaseRowForm();
    const isCompleted = legalCase.stage === 'completed';

    return (
        <div onClick={stopRowClick} role="presentation">
            <Input
                value={form.data.notes}
                onChange={(e) => form.setData('notes', e.target.value)}
                placeholder={
                    isCompleted
                        ? 'Terkunci'
                        : stageWillChange
                          ? 'Catatan wajib'
                          : 'Opsional'
                }
                className="h-8 min-w-[8rem]"
                disabled={isCompleted}
                aria-invalid={!!form.errors.notes}
            />
            <FieldError message={form.errors.notes} />
        </div>
    );
}

export function CaseSaveCell() {
    const { form, legalCase, submit, stopRowClick } = useCaseRowForm();

    if (legalCase.stage === 'completed') {
        return (
            <div className="flex justify-center">
                <span className="text-[11px] text-muted-foreground">—</span>
            </div>
        );
    }

    return (
        <div
            className="flex justify-center"
            onClick={stopRowClick}
            role="presentation"
        >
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
    );
}