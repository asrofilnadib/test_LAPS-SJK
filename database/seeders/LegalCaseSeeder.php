<?php

namespace Database\Seeders;

use App\CaseStage;
use App\Models\LegalCase;
use Illuminate\Database\Seeder;

class LegalCaseSeeder extends Seeder
{
    public function run(): void
    {
        $samples = [
            [
                'case_number' => 'LAPS-2026-001',
                'title' => 'PT Nusantara Jaya vs PT Mitra Sejahtera (Sengketa kontrak)',
                'stage' => CaseStage::Registration,
                'pic' => 'Budi Santoso',
            ],
            [
                'case_number' => 'LAPS-2026-002',
                'title' => 'Siti Aminah vs CV Berkah (Ganti rugi)',
                'stage' => CaseStage::Mediation,
                'pic' => 'Dewi Lestari',
            ],
            [
                'case_number' => 'LAPS-2026-003',
                'title' => 'Koperasi Karya vs Ahmad Hidayat (Pinjaman)',
                'stage' => CaseStage::Adjudication,
                'pic' => 'Rizky Pratama',
            ],
            [
                'case_number' => 'LAPS-2026-004',
                'title' => 'Perumahan Griya Asri vs Warga RT 05 (Lingkungan)',
                'stage' => CaseStage::Decision,
                'pic' => 'Maya Anggraini',
            ],
            [
                'case_number' => 'LAPS-2026-005',
                'title' => 'UD Makmur vs Supplier Bahan Baku (Pengiriman)',
                'stage' => CaseStage::Completed,
                'pic' => 'Agus Wijaya',
            ],
        ];

        foreach ($samples as $sample) {
            LegalCase::query()->updateOrCreate(
                ['case_number' => $sample['case_number']],
                $sample,
            );
        }
    }
}
