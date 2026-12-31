<?php

namespace Database\Factories;

use App\CaseStage;
use App\Models\LegalCase;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends Factory<LegalCase>
 */
class LegalCaseFactory extends Factory
{
    protected $model = LegalCase::class;

    /**
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        return [
            'case_number' => 'LAPS-'.fake()->unique()->numerify('####'),
            'title' => fake()->sentence(4),
            'stage' => CaseStage::Registration,
            'pic' => fake()->name(),
        ];
    }

    public function atStage(CaseStage $stage): static
    {
        return $this->state(fn (): array => ['stage' => $stage]);
    }
}
