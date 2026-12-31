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
    void Swal.fire({
        icon: 'error',
        title,
        text,
        confirmButtonText: 'Mengerti',
    });
}

export function notifyWarning(title: string, text?: string): void {
    void Swal.fire({
        icon: 'warning',
        title,
        text,
        confirmButtonText: 'Mengerti',
    });
}

export function notifyValidationErrors(
    errors: Record<string, string | string[]>,
): void {
    const messages = Object.values(errors)
        .flatMap((value) => (Array.isArray(value) ? value : [value]))
        .filter((value): value is string => Boolean(value));

    notifyWarning(
        'Tidak dapat menyimpan',
        messages[0] ?? 'Periksa kembali data yang Anda masukkan.',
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
