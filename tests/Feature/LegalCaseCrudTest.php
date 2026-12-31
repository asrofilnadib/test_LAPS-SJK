<?php

use App\CaseStage;
use App\Models\LegalCase;
use Illuminate\Foundation\Testing\RefreshDatabase;

uses(RefreshDatabase::class);

it('menambahkan perkara baru', function () {
    $payload = [
        'case_number' => 'LAPS-TEST-001',
        'title' => 'Uji tambah perkara',
        'pic' => 'Tester',
    ];

    $this->post(route('cases.store'), $payload)
        ->assertRedirect(route('cases.index'));

    $this->assertDatabaseHas('legal_cases', [
        ...$payload,
        'stage' => CaseStage::Registration->value,
    ]);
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
