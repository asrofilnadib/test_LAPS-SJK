<?php

namespace App\Services;

use App\Models\LegalCase;
use Illuminate\Support\Facades\DB;

class LegalCaseNumberGenerator
{
    private const string PATTERN_PREFIX = 'LAPS';

    public function next(): string
    {
        return DB::transaction(function (): string {
            $year = (int) now()->format('Y');
            $prefix = sprintf('%s-%d-', self::PATTERN_PREFIX, $year);

            $latestSequence = LegalCase::query()
                ->where('case_number', 'like', $prefix.'%')
                ->lockForUpdate()
                ->pluck('case_number')
                ->map(fn (string $caseNumber): int => $this->sequenceFromCaseNumber($caseNumber, $prefix))
                ->max() ?? 0;

            return sprintf('%s%03d', $prefix, $latestSequence + 1);
        });
    }

    private function sequenceFromCaseNumber(string $caseNumber, string $prefix): int
    {
        if (! str_starts_with($caseNumber, $prefix)) {
            return 0;
        }

        $suffix = substr($caseNumber, strlen($prefix));

        if ($suffix === '' || ! ctype_digit($suffix)) {
            return 0;
        }

        return (int) $suffix;
    }
}
