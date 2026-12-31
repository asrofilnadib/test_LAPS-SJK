import { $ } from '@/lib/selectize';
import type { LegalCaseRow } from '@/types/cases';
import { useEffect, useRef } from 'react';

type SelectizeJQuery = ReturnType<typeof $> & {
    selectize(
        options: SelectizeOptions,
    ): ReturnType<typeof $>;
};

type CaseSelectizeProps = {
    id: string;
    cases: LegalCaseRow[];
    value: string;
    onChange: (legalCaseId: string) => void;
    placeholder?: string;
    enabled?: boolean;
};

function toOptions(cases: LegalCaseRow[]): SelectizeOptionData[] {
    return cases.map((legalCase) => ({
        value: String(legalCase.id),
        text: legalCase.case_number,
        title: legalCase.title,
    }));
}

export function CaseSelectize({
    id,
    cases,
    value,
    onChange,
    placeholder = 'Pilih perkara',
    enabled = true,
}: CaseSelectizeProps) {
    const selectRef = useRef<HTMLSelectElement>(null);
    const onChangeRef = useRef(onChange);
    onChangeRef.current = onChange;

    useEffect(() => {
        const element = selectRef.current;
        if (!element || !enabled) {
            return;
        }

        const $element = $(element);

        ($element as SelectizeJQuery).selectize({
            placeholder,
            allowEmptyOption: true,
            maxItems: 1,
            copyClassesToDropdown: false,
            dropdownParent: 'body',
            valueField: 'value',
            labelField: 'text',
            searchField: ['text', 'title'],
            options: toOptions(cases),
            items: value ? [value] : [],
            render: {
                option: (
                    data: SelectizeOptionData,
                    escape: (input: string) => string,
                ) =>
                    `<div><div class="case-selectize-number">${escape(data.text)}</div><div class="case-selectize-title">${escape(data.title ?? '')}</div></div>`,
                item: (
                    data: SelectizeOptionData,
                    escape: (input: string) => string,
                ) =>
                    `<div class="case-selectize-number">${escape(data.text)}</div>`,
            },
            onChange: (selected: string) => {
                onChangeRef.current(selected ?? '');
            },
        });

        const api = element.selectize;
        if (!api) {
            return;
        }

        return () => {
            api.destroy();
        };
    }, [id, enabled, placeholder]);

    useEffect(() => {
        const api = selectRef.current?.selectize;
        if (!api || !enabled) {
            return;
        }

        api.clearOptions();
        toOptions(cases).forEach((option) => api.addOption(option));
        api.refreshOptions(false);

        const current = api.getValue();
        if (value && current !== value) {
            api.setValue(value, true);
        }
        if (!value && current) {
            api.setValue('', true);
        }
    }, [cases, value]);

    return (
        <select
            ref={selectRef}
            id={id}
            className="case-selectize-native w-full"
            defaultValue={value}
        >
            <option value=""></option>
            {cases.map((legalCase) => (
                <option key={legalCase.id} value={legalCase.id}>
                    {legalCase.case_number}
                </option>
            ))}
        </select>
    );
}