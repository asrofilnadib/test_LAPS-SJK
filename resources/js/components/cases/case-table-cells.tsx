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
import { cn } from '@/lib/utils';
import type { LegalCaseRow } from '@/types/cases';
import { useCaseRowForm } from '@/components/cases/case-row-form-context';

export function stageBadgeClass(stage: string): string {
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

export function CaseNumberCell({ legalCase }: { legalCase: LegalCaseRow }) {
    return (
        <span className="font-mono text-xs font-medium">
            {legalCase.case_number}
        </span>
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

    return (
        <div onClick={stopRowClick} role="presentation">
            <Select
                value={form.data.stage}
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
    const { form, stopRowClick } = useCaseRowForm();

    return (
        <div onClick={stopRowClick} role="presentation">
            <Input
                value={form.data.pic}
                onChange={(e) => form.setData('pic', e.target.value)}
                className="h-8 min-w-[7rem]"
                aria-invalid={!!form.errors.pic}
            />
            <FieldError message={form.errors.pic} />
        </div>
    );
}

export function CaseNotesCell() {
    const { form, stageWillChange, stopRowClick } = useCaseRowForm();

    return (
        <div onClick={stopRowClick} role="presentation">
            <Input
                value={form.data.notes}
                onChange={(e) => form.setData('notes', e.target.value)}
                placeholder={stageWillChange ? 'Catatan wajib' : 'Opsional'}
                className="h-8 min-w-[8rem]"
                aria-invalid={!!form.errors.notes}
            />
            <FieldError message={form.errors.notes} />
        </div>
    );
}

export function CaseSaveCell() {
    const { form, submit, stopRowClick } = useCaseRowForm();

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