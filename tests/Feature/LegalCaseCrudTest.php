<?php

use App\CaseStage;
use App\Models\LegalCase;
use Illuminate\Foundation\Testing\RefreshDatabase;

uses(RefreshDatabase::class);

it('menambahkan perkara baru dengan nomor otomatis', function () {
    $payload = [
        'title' => 'Uji tambah perkara',
        'pic' => 'Tester',
    ];

    $year = now()->year;

    $this->post(route('cases.store'), $payload)
        ->assertRedirect(route('cases.index'));

    $legalCase = LegalCase::query()->first();

    expect($legalCase)
        ->not->toBeNull()
        ->title->toBe('Uji tambah perkara')
        ->pic->toBe('Tester')
        ->stage->toBe(CaseStage::Registration)
        ->case_number->toBe(sprintf('LAPS-%d-001', $year));
});

it('menaikkan nomor perkara otomatis secara berurutan', function () {
    LegalCase::factory()->create([
        'case_number' => sprintf('LAPS-%d-005', now()->year),
    ]);

    $this->post(route('cases.store'), [
        'title' => 'Perkara keenam',
        'pic' => 'Tester',
    ])->assertRedirect(route('cases.index'));

    expect(LegalCase::query()->orderByDesc('id')->first())
        ->case_number->toBe(sprintf('LAPS-%d-006', now()->year));
});

it('mengubah detail perkara', function () {
    $legalCase = LegalCase::factory()->create();

    $this->put(route('cases.update-details', $legalCase), [
        'case_number' => 'LAPS-UPDATED',
        'title' => 'Judul diperbarui',
        'pic' => 'PIC Baru',
    ])->assertRedirect(route('cases.index'));

    expect($legalCase->fresh())
        ->case_number->toBe('LAPS-UPDATED')
        ->title->toBe('Judul diperbarui')
        ->pic->toBe('PIC Baru');
});

it('menghapus perkara', function () {
    $legalCase = LegalCase::factory()->create();

    $this->delete(route('cases.destroy', $legalCase))
        ->assertRedirect(route('cases.index'));

    $this->assertDatabaseMissing('legal_cases', ['id' => $legalCase->id]);
});
