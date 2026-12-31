<?php

use App\CaseStage;
use App\Models\LegalCase;
use App\Models\LegalCaseStatusHistory;
use Illuminate\Foundation\Testing\RefreshDatabase;

uses(RefreshDatabase::class);

it('menampilkan halaman daftar perkara', function () {
    LegalCase::factory()->create();

    $this->get(route('cases.index'))
        ->assertOk()
        ->assertInertia(fn ($page) => $page
            ->component('cases/index')
            ->has('cases', 1));
});

it('memajukan tahap perkara dan mencatat riwayat', function () {
    $legalCase = LegalCase::factory()->atStage(CaseStage::Registration)->create([
        'pic' => 'PIC Lama',
    ]);

    $response = $this->patch(route('cases.update', $legalCase), [
        'stage' => CaseStage::Mediation->value,
        'pic' => 'PIC Baru',
        'notes' => 'Mediasi dimulai setelah dokumen lengkap.',
    ]);

    $response->assertRedirect(route('cases.index'));

    $legalCase->refresh();

    expect($legalCase->stage)->toBe(CaseStage::Mediation)
        ->and($legalCase->pic)->toBe('PIC Baru');

    $this->assertDatabaseHas('legal_case_status_histories', [
        'legal_case_id' => $legalCase->id,
        'from_stage' => CaseStage::Registration->value,
        'to_stage' => CaseStage::Mediation->value,
        'notes' => 'Mediasi dimulai setelah dokumen lengkap.',
    ]);
});

it('menolak loncat tahap', function () {
    $legalCase = LegalCase::factory()->atStage(CaseStage::Registration)->create();

    $this->patch(route('cases.update', $legalCase), [
        'stage' => CaseStage::Adjudication->value,
        'pic' => $legalCase->pic,
        'notes' => 'Coba loncat',
    ])->assertInvalid(['stage']);

    expect($legalCase->fresh()->stage)->toBe(CaseStage::Registration);
    expect(LegalCaseStatusHistory::query()->count())->toBe(0);
});

it('mewajibkan catatan saat tahap berubah', function () {
    $legalCase = LegalCase::factory()->atStage(CaseStage::Mediation)->create();

    $this->patch(route('cases.update', $legalCase), [
        'stage' => CaseStage::Adjudication->value,
        'pic' => $legalCase->pic,
        'notes' => '',
    ])->assertInvalid(['notes']);
});

it('mengembalikan error validasi inertia bukan json', function () {
    $legalCase = LegalCase::factory()->atStage(CaseStage::Mediation)->create();

    $response = $this
        ->from(route('cases.index'))
        ->withHeaders(['X-Inertia' => 'true'])
        ->patch(route('cases.update', $legalCase), [
            'stage' => CaseStage::Adjudication->value,
            'pic' => $legalCase->pic,
            'notes' => '',
        ]);

    $response
        ->assertRedirect(route('cases.index'))
        ->assertSessionHasErrors(['notes']);

    expect($response->headers->get('content-type') ?? '')
        ->not->toContain('application/json');
});

it('mengizinkan ubah pic tanpa catatan jika tahap sama', function () {
    $legalCase = LegalCase::factory()->atStage(CaseStage::Mediation)->create([
        'pic' => 'PIC Lama',
    ]);

    $this->patch(route('cases.update', $legalCase), [
        'stage' => CaseStage::Mediation->value,
        'pic' => 'PIC Baru',
    ])->assertRedirect(route('cases.index'));

    expect($legalCase->fresh()->pic)->toBe('PIC Baru');
    expect(LegalCaseStatusHistory::query()->count())->toBe(0);
});

it('menolak ubah tahap perkara yang sudah selesai', function () {
    $legalCase = LegalCase::factory()->atStage(CaseStage::Completed)->create();

    $this->patch(route('cases.update', $legalCase), [
        'stage' => CaseStage::Decision->value,
        'pic' => $legalCase->pic,
        'notes' => 'Rollback',
    ])->assertInvalid(['stage']);
});
