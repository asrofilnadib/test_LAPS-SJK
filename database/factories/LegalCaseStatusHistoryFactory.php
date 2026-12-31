<?php

namespace Database\Factories;

use App\CaseStage;
use App\Models\LegalCase;
use App\Models\LegalCaseStatusHistory;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends Factory<LegalCaseStatusHistory>
 */
class LegalCaseStatusHistoryFactory extends Factory
{
    protected $model = LegalCaseStatusHistory::class;

    /**
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        return [
            'legal_case_id' => LegalCase::factory(),
            'from_stage' => CaseStage::Registration->value,
            'to_stage' => CaseStage::Mediation->value,
            'notes' => fake()->sentence(),
        ];
    }
}
