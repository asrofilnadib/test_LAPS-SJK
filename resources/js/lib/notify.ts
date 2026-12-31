import Swal from 'sweetalert2';
import 'sweetalert2/dist/sweetalert2.min.css';

const toast = Swal.mixin({
    toast: true,
    position: 'top-end',
    showConfirmButton: false,
    timer: 3200,
    timerProgressBar: true,
    didOpen: (popup) => {
        popup.setAttribute('role', 'status');
    },
});

export function notifySuccess(title: string): void {
    void toast.fire({
        icon: 'success',
        title,
    });
}

export function notifyError(title: string, text?: string): void {
    void toast.fire({
        icon: 'error',
        title,
        text,
    });
}

export function notifyValidationErrors(
    errors: Record<string, string | string[]>,
): void {
    const first = Object.values(errors)[0];
    const message = Array.isArray(first) ? first[0] : first;

    notifyError(
        message ?? 'Periksa kembali data yang Anda masukkan.',
    );
}

export async function confirmDelete(message: string): Promise<boolean> {
    const result = await Swal.fire({
        title: 'Hapus perkara?',
        text: message,
        icon: 'warning',
        showCancelButton: true,
        confirmButtonText: 'Ya, hapus',
        cancelButtonText: 'Batal',
        confirmButtonColor: 'var(--destructive)',
        reverseButtons: true,
        focusCancel: true,
    });

    return result.isConfirmed;
}