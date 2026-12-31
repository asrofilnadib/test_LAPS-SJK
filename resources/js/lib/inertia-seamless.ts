import type { FormDataConvertible, HttpExceptionResponse } from '@inertiajs/core';
import type { VisitOptions } from '@inertiajs/core';
import { notifyError, notifySuccess, notifyValidationErrors } from '@/lib/notify';

export const casesPartialReload = {
    preserveScroll: true,
    only: ['cases'],
} satisfies Pick<VisitOptions, 'preserveScroll' | 'only'>;

type SeamlessCallbacks = {
    successMessage: string;
    onSuccess?: () => void;
};

function messageFromHttpException(response: HttpExceptionResponse): string | null {
    const { data } = response;

    if (typeof data === 'string' && data.trim() !== '') {
        try {
            return messageFromHttpException({
                ...response,
                data: JSON.parse(data) as Record<string, unknown>,
            });
        } catch {
            return null;
        }
    }

    if (typeof data !== 'object' || data === null) {
        return null;
    }

    if ('errors' in data && data.errors && typeof data.errors === 'object') {
        const first = Object.values(data.errors as Record<string, string | string[]>)[0];
        const message = Array.isArray(first) ? first[0] : first;

        return message ?? null;
    }

    if ('message' in data && typeof data.message === 'string') {
        return data.message;
    }

    return null;
}

export function seamlessMutationOptions({
    successMessage,
    onSuccess,
}: SeamlessCallbacks): Pick<
    VisitOptions,
    | 'preserveScroll'
    | 'only'
    | 'onSuccess'
    | 'onError'
    | 'onHttpException'
    | 'onNetworkError'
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
        onHttpException: (response) => {
            notifyError(
                'Permintaan gagal',
                messageFromHttpException(response) ??
                    'Terjadi kesalahan saat memproses data. Coba lagi.',
            );
        },
        onNetworkError: () => {
            notifyError(
                'Koneksi terputus',
                'Tidak dapat terhubung ke server. Periksa jaringan Anda.',
            );
        },
    };
}
