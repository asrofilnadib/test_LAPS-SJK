import { Button } from '@/components/ui/button';
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import {
    destroy as destroyLegalCase,
    store as storeLegalCase,
    updateDetails as updateLegalCaseDetails,
} from '@/actions/App/Http/Controllers/Api/LegalCaseController';
import type { LegalCaseRow } from '@/types/cases';
import { router, useForm } from '@inertiajs/react';
import { FolderKanbanIcon } from 'lucide-react';
import { useEffect, useState } from 'react';

type CaseCrudDialogProps = {
    cases: LegalCaseRow[];
    selectedCaseId: number | null;
};

function FormField({
    label,
    id,
    error,
    children,
}: {
    label: string;
    id: string;
    error?: string;
    children: React.ReactNode;
}) {
    return (
        <div className="grid gap-1.5">
            <Label htmlFor={id} className="text-xs">
                {label}
            </Label>
            {children}
            {error && (
                <p className="text-[11px] text-destructive">{error}</p>
            )}
        </div>
    );
}

export function CaseCrudDialog({ cases, selectedCaseId }: CaseCrudDialogProps) {
    const [open, setOpen] = useState(false);
    const [tab, setTab] = useState('create');

    const createForm = useForm({
        case_number: '',
        title: '',
        pic: '',
    });

    const editForm = useForm({
        legal_case_id: selectedCaseId ? String(selectedCaseId) : '',
        case_number: '',
        title: '',
        pic: '',
    });

    const deleteForm = useForm({
        legal_case_id: selectedCaseId ? String(selectedCaseId) : '',
    });

    useEffect(() => {
        if (!open) {
            return;
        }

        const preferredId = selectedCaseId ?? cases[0]?.id ?? null;

        if (preferredId !== null) {
            const match = cases.find((c) => c.id === preferredId);
            if (match) {
                editForm.setData({
                    legal_case_id: String(match.id),
                    case_number: match.case_number,
                    title: match.title,
                    pic: match.pic,
                });
                deleteForm.setData({ legal_case_id: String(match.id) });
            }
        }
    }, [open, selectedCaseId, cases]);

    const loadEditCase = (id: string) => {
        const match = cases.find((c) => c.id === Number(id));
        if (!match) {
            return;
        }

        editForm.setData({
            legal_case_id: id,
            case_number: match.case_number,
            title: match.title,
            pic: match.pic,
        });
    };

    const submitCreate = (event: React.FormEvent) => {
        event.preventDefault();
        createForm.post(storeLegalCase.url(), {
            preserveScroll: true,
            onSuccess: () => {
                createForm.reset();
                setOpen(false);
            },
        });
    };

    const submitEdit = (event: React.FormEvent) => {
        event.preventDefault();
        const id = editForm.data.legal_case_id;
        if (!id) {
            return;
        }

        editForm.put(updateLegalCaseDetails.url(id), {
            preserveScroll: true,
            onSuccess: () => setOpen(false),
        });
    };

    const submitDelete = () => {
        const id = deleteForm.data.legal_case_id;
        if (!id) {
            return;
        }

        router.delete(destroyLegalCase.url(id), {
            preserveScroll: true,
            onSuccess: () => setOpen(false),
        });
    };

    const selectedForDelete = cases.find(
        (c) => c.id === Number(deleteForm.data.legal_case_id),
    );

    return (
        <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger
                render={
                    <Button type="button" variant="outline" size="sm" />
                }
            >
                <FolderKanbanIcon className="size-4" />
                Kelola data
            </DialogTrigger>
            <DialogContent className="sm:max-w-md">
                <DialogHeader>
                    <DialogTitle>CRUD Perkara</DialogTitle>
                    <DialogDescription>
                        Tambah, ubah, atau hapus data master perkara. Perubahan
                        tahap tetap dilakukan dari tabel utama.
                    </DialogDescription>
                </DialogHeader>

                <Tabs value={tab} onValueChange={setTab}>
                    <TabsList className="grid w-full grid-cols-3">
                        <TabsTrigger value="create">Tambah</TabsTrigger>
                        <TabsTrigger value="edit">Ubah</TabsTrigger>
                        <TabsTrigger value="delete">Hapus</TabsTrigger>
                    </TabsList>

                    <TabsContent value="create" className="mt-3">
                        <form
                            onSubmit={submitCreate}
                            className="grid gap-3"
                            id="case-create-form"
                        >
                            <FormField
                                label="Nomor perkara"
                                id="create-case-number"
                                error={createForm.errors.case_number}
                            >
                                <Input
                                    id="create-case-number"
                                    value={createForm.data.case_number}
                                    onChange={(e) =>
                                        createForm.setData(
                                            'case_number',
                                            e.target.value,
                                        )
                                    }
                                />
                            </FormField>
                            <FormField
                                label="Judul / para pihak"
                                id="create-title"
                                error={createForm.errors.title}
                            >
                                <Input
                                    id="create-title"
                                    value={createForm.data.title}
                                    onChange={(e) =>
                                        createForm.setData(
                                            'title',
                                            e.target.value,
                                        )
                                    }
                                />
                            </FormField>
                            <FormField
                                label="PIC"
                                id="create-pic"
                                error={createForm.errors.pic}
                            >
                                <Input
                                    id="create-pic"
                                    value={createForm.data.pic}
                                    onChange={(e) =>
                                        createForm.setData('pic', e.target.value)
                                    }
                                />
                            </FormField>
                            <p className="text-xs text-muted-foreground">
                                Perkara baru otomatis berada pada tahap
                                Registrasi.
                            </p>
                        </form>
                    </TabsContent>

                    <TabsContent value="edit" className="mt-3">
                        <form
                            onSubmit={submitEdit}
                            className="grid gap-3"
                            id="case-edit-form"
                        >
                            <FormField label="Pilih perkara" id="edit-select">
                                <Select
                                    value={editForm.data.legal_case_id}
                                    onValueChange={(value) => {
                                        if (value !== null) {
                                            loadEditCase(String(value));
                                        }
                                    }}
                                >
                                    <SelectTrigger className="w-full">
                                        <SelectValue placeholder="Pilih perkara" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        {cases.map((legalCase) => (
                                            <SelectItem
                                                key={legalCase.id}
                                                value={String(legalCase.id)}
                                            >
                                                {legalCase.case_number}
                                            </SelectItem>
                                        ))}
                                    </SelectContent>
                                </Select>
                            </FormField>
                            <FormField
                                label="Nomor perkara"
                                id="edit-case-number"
                                error={editForm.errors.case_number}
                            >
                                <Input
                                    id="edit-case-number"
                                    value={editForm.data.case_number}
                                    onChange={(e) =>
                                        editForm.setData(
                                            'case_number',
                                            e.target.value,
                                        )
                                    }
                                />
                            </FormField>
                            <FormField
                                label="Judul / para pihak"
                                id="edit-title"
                                error={editForm.errors.title}
                            >
                                <Input
                                    id="edit-title"
                                    value={editForm.data.title}
                                    onChange={(e) =>
                                        editForm.setData(
                                            'title',
                                            e.target.value,
                                        )
                                    }
                                />
                            </FormField>
                            <FormField
                                label="PIC"
                                id="edit-pic"
                                error={editForm.errors.pic}
                            >
                                <Input
                                    id="edit-pic"
                                    value={editForm.data.pic}
                                    onChange={(e) =>
                                        editForm.setData('pic', e.target.value)
                                    }
                                />
                            </FormField>
                        </form>
                    </TabsContent>

                    <TabsContent value="delete" className="mt-3">
                        <div className="grid gap-3">
                            <FormField label="Pilih perkara" id="delete-select">
                                <Select
                                    value={deleteForm.data.legal_case_id}
                                    onValueChange={(value) => {
                                        if (value !== null) {
                                            deleteForm.setData(
                                                'legal_case_id',
                                                String(value),
                                            );
                                        }
                                    }}
                                >
                                    <SelectTrigger className="w-full">
                                        <SelectValue placeholder="Pilih perkara" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        {cases.map((legalCase) => (
                                            <SelectItem
                                                key={legalCase.id}
                                                value={String(legalCase.id)}
                                            >
                                                {legalCase.case_number}
                                            </SelectItem>
                                        ))}
                                    </SelectContent>
                                </Select>
                            </FormField>
                            {selectedForDelete && (
                                <p className="rounded-md border border-destructive/30 bg-destructive/5 px-2.5 py-2 text-xs text-destructive">
                                    Hapus permanen{' '}
                                    <span className="font-medium">
                                        {selectedForDelete.case_number}
                                    </span>
                                    {' — '}
                                    {selectedForDelete.title}
                                </p>
                            )}
                        </div>
                    </TabsContent>
                </Tabs>

                <DialogFooter className="mt-2 border-t-0 bg-transparent p-0 sm:justify-end">
                    {tab === 'create' && (
                        <Button
                            type="submit"
                            form="case-create-form"
                            disabled={createForm.processing}
                        >
                            Simpan perkara
                        </Button>
                    )}
                    {tab === 'edit' && (
                        <Button
                            type="submit"
                            form="case-edit-form"
                            disabled={editForm.processing}
                        >
                            Perbarui data
                        </Button>
                    )}
                    {tab === 'delete' && (
                        <Button
                            type="button"
                            variant="destructive"
                            disabled={!deleteForm.data.legal_case_id}
                            onClick={submitDelete}
                        >
                            Hapus perkara
                        </Button>
                    )}
                </DialogFooter>
            </DialogContent>
        </Dialog>
    );
}