import type { CaseHistory, StageOption } from '@/types/cases';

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

export const CASE_PIPELINE: StageOption[] = [
    { value: 'registration', label: 'Registrasi' },
    { value: 'mediation', label: 'Mediasi' },
    { value: 'adjudication', label: 'Adjudikasi' },
    { value: 'decision', label: 'Putusan' },
    { value: 'completed', label: 'Selesai' },
];

export type PipelineStepStatus = 'done' | 'current' | 'upcoming';

export function pipelineIndex(stage: string): number {
    const index = CASE_PIPELINE.findIndex((step) => step.value === stage);

    return index === -1 ? 0 : index;
}

export function stepStatus(
    stepValue: string,
    currentStage: string,
): PipelineStepStatus {
    const stepIndex = pipelineIndex(stepValue);
    const currentIndex = pipelineIndex(currentStage);

    if (stepIndex < currentIndex) {
        return 'done';
    }

    if (stepIndex === currentIndex) {
        return 'current';
    }

    return 'upcoming';
}

export function arrivalForStage(
    histories: CaseHistory[],
    stage: string,
): CaseHistory | undefined {
    return [...histories]
        .reverse()
        .find((entry) => entry.to_stage === stage);
}
