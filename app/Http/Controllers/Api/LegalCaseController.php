<?php

namespace App\Http\Controllers\Api;

use App\CaseStage;
use App\Http\Controllers\Controller;
use App\Http\Requests\StoreLegalCaseRequest;
use App\Http\Requests\UpdateLegalCaseDetailsRequest;
use App\Http\Requests\UpdateLegalCaseStatusRequest;
use App\Models\LegalCase;
use App\Services\LegalCaseService;
use Illuminate\Http\RedirectResponse;

class LegalCaseController extends Controller
{
    public function store(
        StoreLegalCaseRequest $request,
        LegalCaseService $legalCaseService,
    ): RedirectResponse {
        $legalCaseService->create($request->validated());

        return redirect()
            ->route('cases.index')
            ->with('success', 'Perkara baru berhasil ditambahkan.');
    }

    public function update(
        UpdateLegalCaseStatusRequest $request,
        LegalCase $legalCase,
        LegalCaseService $legalCaseService,
    ): RedirectResponse {
        $validated = $request->validated();

        $legalCaseService->update(
            $legalCase,
            CaseStage::from($validated['stage']),
            $validated['pic'],
            $validated['notes'] ?? null,
        );

        return redirect()
            ->route('cases.index')
            ->with('success', 'Perkara berhasil diperbarui.');
    }

    public function updateDetails(
        UpdateLegalCaseDetailsRequest $request,
        LegalCase $legalCase,
        LegalCaseService $legalCaseService,
    ): RedirectResponse {
        $legalCaseService->updateDetails($legalCase, $request->validated());

        return redirect()
            ->route('cases.index')
            ->with('success', 'Data perkara berhasil diubah.');
    }

    public function destroy(
        LegalCase $legalCase,
        LegalCaseService $legalCaseService,
    ): RedirectResponse {
        $legalCaseService->delete($legalCase);

        return redirect()
            ->route('cases.index')
            ->with('success', 'Perkara berhasil dihapus.');
    }
}
