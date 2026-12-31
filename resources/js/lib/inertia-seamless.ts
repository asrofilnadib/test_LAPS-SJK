import type { FormDataConvertible } from '@inertiajs/core';
import type { VisitOptions } from '@inertiajs/core';
import {
    notifySuccess,
    notifyValidationErrors,
} from '@/lib/notify';

export const casesPartialReload = {
    preserveScroll: true,
    only: ['cases'],
} satisfies Pick<VisitOptions, 'preserveScroll' | 'only'>;

type SeamlessCallbacks = {
    successMessage: string;
    onSuccess?: () => void;
};

export function seamlessMutationOptions({
    successMessage,
    onSuccess,
}: SeamlessCallbacks): Pick<
    VisitOptions,
    'preserveScroll' | 'only' | 'onSuccess' | 'onError'
> {
    return {
        ...casesPartialReload,
        onSuccess: () => {
            notifySuccess(successMessage);
            onSuccess?.();
        },
        onError: (errors: Record<string, FormDataConvertible>) => {
            notifyValidationErrors(errors as Record<string, string | string[]>);
        },
    };
}