<?php

namespace App\Http\Controllers;

use App\CaseStage;
use App\Http\Requests\StoreLegalCaseRequest;
use App\Http\Requests\UpdateLegalCaseDetailsRequest;
use App\Http\Requests\UpdateLegalCaseStatusRequest;
use App\Models\LegalCase;
use App\Services\CaseWorkflowService;
use App\Services\LegalCaseService;
use Illuminate\Http\RedirectResponse;
use Inertia\Inertia;
use Inertia\Response;

class LegalCaseController extends Controller
{
    public function index(CaseWorkflowService $workflow): Response
    {
        $cases = LegalCase::query()
            ->with(['statusHistories' => fn ($query) => $query->latest()])
            ->orderBy('case_number')
            ->get()
            ->map(function (LegalCase $legalCase) use ($workflow): array {
                return [
                    'id' => $legalCase->id,
                    'case_number' => $legalCase->case_number,
                    'title' => $legalCase->title,
                    'stage' => $legalCase->stage->value,
                    'stage_label' => $legalCase->stage->label(),
                    'pic' => $legalCase->pic,
                    'allowed_stages' => array_map(
                        fn (CaseStage $stage) => [
                            'value' => $stage->value,
                            'label' => $stage->label(),
                        ],
                        $workflow->allowedTargetStages($legalCase->stage),
                    ),
                    'histories' => $legalCase->statusHistories->map(fn ($history) => [
                        'id' => $history->id,
                        'from_stage' => $history->from_stage,
                        'from_stage_label' => $history->fromStageLabel(),
                        'to_stage' => $history->to_stage,
                        'to_stage_label' => $history->toStageLabel(),
                        'notes' => $history->notes,
                        'created_at' => $history->created_at?->toIso8601String(),
                    ]),
                ];
            });

        return Inertia::render('cases/index', [
            'cases' => $cases,
            'stageOptions' => CaseStage::options(),
        ]);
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

    public function store(
        StoreLegalCaseRequest $request,
        LegalCaseService $legalCaseService,
    ): RedirectResponse {
        $legalCaseService->create($request->validated());

        return redirect()
            ->route('cases.index')
            ->with('success', 'Perkara baru berhasil ditambahkan.');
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
