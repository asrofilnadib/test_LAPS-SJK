import { update as updateLegalCase } from '@/actions/App/Http/Controllers/Api/LegalCaseController';
import { seamlessMutationOptions } from '@/lib/inertia-seamless';
import type { LegalCaseRow } from '@/types/cases';
import { useForm } from '@inertiajs/react';
import { createContext, useContext, useEffect, type ReactNode } from 'react';

type RowForm = ReturnType<
    typeof useForm<{ stage: string; pic: string; notes: string }>
>;

type CaseRowFormContextValue = {
    form: RowForm;
    legalCase: LegalCaseRow;
    stageWillChange: boolean;
    submit: () => void;
    stopRowClick: (event: React.MouseEvent) => void;
};

const CaseRowFormContext = createContext<CaseRowFormContextValue | null>(null);

export function CaseRowFormProvider({
    legalCase,
    children,
}: {
    legalCase: LegalCaseRow;
    children: ReactNode;
}) {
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
    }, [legalCase.stage, legalCase.pic, legalCase.id]);

    const submit = () => {
        form.patch(
            updateLegalCase.url(legalCase.id),
            seamlessMutationOptions({
                successMessage: 'Perkara berhasil diperbarui.',
                onSuccess: () => form.setData('notes', ''),
            }),
        );
    };

    const stopRowClick = (event: React.MouseEvent) => {
        event.stopPropagation();
    };

    const value: CaseRowFormContextValue = {
        form,
        legalCase,
        stageWillChange,
        submit,
        stopRowClick,
    };

    return (
        <CaseRowFormContext.Provider value={value}>
            {children}
        </CaseRowFormContext.Provider>
    );
}

export function useCaseRowForm(): CaseRowFormContextValue {
    const context = useContext(CaseRowFormContext);
    if (!context) {
        throw new Error('useCaseRowForm harus di dalam CaseRowFormProvider');
    }

    return context;
}