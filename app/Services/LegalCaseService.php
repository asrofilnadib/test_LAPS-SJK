<?php

namespace App\Services;

use App\CaseStage;
use App\Models\LegalCase;
use App\Models\LegalCaseStatusHistory;
use Illuminate\Support\Facades\DB;

class LegalCaseService
{
    public function __construct(private CaseWorkflowService $workflow) {}

    public function update(
        LegalCase $legalCase,
        CaseStage $targetStage,
        string $pic,
        ?string $notes = null,
    ): LegalCase {
        return DB::transaction(function () use ($legalCase, $targetStage, $pic, $notes): LegalCase {
            $currentStage = $legalCase->stage;

            $this->workflow->assertCanTransition($currentStage, $targetStage);

            $stageChanged = $currentStage !== $targetStage;

            if ($stageChanged) {
                LegalCaseStatusHistory::query()->create([
                    'legal_case_id' => $legalCase->id,
                    'from_stage' => $currentStage->value,
                    'to_stage' => $targetStage->value,
                    'notes' => $notes ?? '',
                ]);

                $legalCase->stage = $targetStage;
            }

            $legalCase->pic = $pic;
            $legalCase->save();

            return $legalCase->fresh(['statusHistories']);
        });
    }
}
