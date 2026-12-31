import 'jquery';

declare global {
    interface SelectizeOptionData {
        value: string;
        text: string;
        title?: string;
    }

    interface SelectizeOptions {
        placeholder?: string;
        allowEmptyOption?: boolean;
        copyClassesToDropdown?: boolean;
        dropdownParent?: string | null;
        maxItems?: number | null;
        valueField?: string;
        labelField?: string;
        searchField?: string[];
        options?: SelectizeOptionData[];
        items?: string[];
        render?: {
            option?: (
                data: SelectizeOptionData,
                escape: (input: string) => string,
            ) => string;
            item?: (
                data: SelectizeOptionData,
                escape: (input: string) => string,
            ) => string;
        };
        onChange?: (value: string) => void;
    }

    interface SelectizeApi {
        destroy(): void;
        clearOptions(): void;
        addOption(data: SelectizeOptionData): void;
        refreshOptions(triggerDropdown?: boolean): void;
        setValue(value: string, silent?: boolean): void;
        getValue(): string;
    }

    interface HTMLElement {
        selectize?: SelectizeApi;
    }
}

declare module 'jquery' {
    interface JQuery<TElement = HTMLElement> {
        selectize(options?: SelectizeOptions): this;
    }
}