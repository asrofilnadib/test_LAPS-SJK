<?php

namespace App\Services;

use App\CaseStage;
use App\Models\LegalCase;
use App\Models\LegalCaseStatusHistory;
use Illuminate\Support\Facades\DB;

class LegalCaseService
{
    public function __construct(
        private CaseWorkflowService $workflow,
        private LegalCaseNumberGenerator $caseNumbers,
    ) {}

    /**
     * @param  array{title: string, pic: string}  $data
     */
    public function create(array $data): LegalCase
    {
        return LegalCase::query()->create([
            'case_number' => $this->caseNumbers->next(),
            'title' => $data['title'],
            'pic' => $data['pic'],
            'stage' => CaseStage::Registration,
        ]);
    }

    /**
     * @param  array{case_number: string, title: string, pic: string}  $data
     */
    public function updateDetails(LegalCase $legalCase, array $data): LegalCase
    {
        $legalCase->fill([
            'case_number' => $data['case_number'],
            'title' => $data['title'],
            'pic' => $data['pic'],
        ]);
        $legalCase->save();

        return $legalCase->fresh(['statusHistories']);
    }

    public function delete(LegalCase $legalCase): void
    {
        $legalCase->delete();
    }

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
