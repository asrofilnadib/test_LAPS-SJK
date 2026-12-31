# LAPS SJK — Mini App Manajemen Perkara

Studi kasus mini aplikasi manajemen perkara (satu halaman): tabel perkara, perubahan tahap dengan validasi alur kerja, PIC, dan riwayat perubahan status.

## Ringkasan fitur

- Daftar perkara: nomor, judul/para pihak, tahap saat ini, dropdown tahap berikutnya, PIC, catatan, dan tombol simpan.
- Perkara baru: nomor otomatis `LAPS-{tahun}-001`, `002`, … (unik, tanpa input manual).
- Riwayat: setiap perubahan tahap dicatat (tahap lama → baru, catatan, waktu) dan ditampilkan di panel kanan.
- Validasi: tahap tidak boleh dilewati; catatan wajib saat tahap berubah.
- Tanpa autentikasi (langsung akses halaman utama).

## Tech stack

| Lapisan   | Teknologi                          |
| --------- | ---------------------------------- |
| Backend   | Laravel 13, PHP 8.3                |
| Frontend  | React 19 + Inertia.js v3           |
| UI        | shadcn/ui, Data Table ([TanStack Table](https://tanstack.com/table) v8), picker perkara dengan pencarian |
| Styling   | Tailwind CSS v4                    |
| Database  | MySQL 8 (atau SQLite untuk testing) |

## Struktur folder (inti)

```
app/
  CaseStage.php                 # Enum tahap perkara
  Http/Controllers/LegalCaseController.php
  Http/Requests/UpdateLegalCaseStatusRequest.php
  Models/LegalCase.php
  Models/LegalCaseStatusHistory.php
  Services/CaseWorkflowService.php
  Services/LegalCaseService.php
database/migrations/            # legal_cases, legal_case_status_histories
database/seeders/LegalCaseSeeder.php
resources/js/components/ui/       # komponen shadcn (button, table, select, …)
resources/js/pages/cases/index.tsx
components.json                  # konfigurasi shadcn CLI
routes/web.php              # halaman Inertia (GET /)
routes/api.php              # mutasi perkara di prefix /api
bootstrap/app.php           # mount api.php dengan middleware web + CSRF
tests/Feature/LegalCaseStatusUpdateTest.php
```

## Instalasi & menjalankan

**Prasyarat:** PHP 8.3+, Composer, Node.js, MySQL (atau sesuaikan `.env`).

```bash
composer install
cp .env.example .env   # jika belum ada
php artisan key:generate
```

Atur database di `.env`:

```env
DB_CONNECTION=mysql
DB_HOST=127.0.0.1
DB_PORT=3306
DB_DATABASE=test_laps
DB_USERNAME=your_user
DB_PASSWORD=your_password
```

```bash
php artisan migrate
php artisan db:seed
npm install
npm run build
php artisan serve
```

Menambah komponen shadcn lain:

```bash
npx shadcn@latest add dialog tabs -y
```

Untuk development dengan hot reload:

```bash
composer run dev
```

Buka `http://localhost:8000`.

## API routes

Semua mutasi data memakai prefix `/api` (nama route tetap `cases.*`):

| Method | URI | Nama |
| ------ | --- | ---- |
| POST | `/api/legal-cases` | `cases.store` |
| PATCH | `/api/legal-cases/{legalCase}` | `cases.update` |
| PUT | `/api/legal-cases/{legalCase}/details` | `cases.update-details` |
| DELETE | `/api/legal-cases/{legalCase}` | `cases.destroy` |

Halaman utama tetap di `web.php`: `GET /` → Inertia.

Frontend memanggil endpoint lewat Wayfinder: `@/actions/App/Http/Controllers/Api/LegalCaseController`.

## Logika alur tahap (workflow)

Tahap berurutan dan hanya boleh **maju satu langkah** per pembaruan:

1. **Registrasi** → 2. **Mediasi** → 3. **Adjudikasi** → 4. **Putusan** → 5. **Selesai**

Aturan:

- Dari tahap saat ini, dropdown hanya menawarkan **tahap saat ini** atau **tahap berikutnya** (kecuali sudah Selesai — hanya Selesai).
- Loncat tahap (misalnya Registrasi langsung ke Adjudikasi) ditolak oleh `CaseWorkflowService`.
- Mengubah **hanya PIC** pada tahap yang sama tidak membuat entri riwayat; **catatan tidak wajib**.
- Mengubah **tahap** wajib disertai **catatan**; `LegalCaseService` menulis baris ke `legal_case_status_histories` dalam transaksi database.

## Testing

```bash
php artisan test --compact
```