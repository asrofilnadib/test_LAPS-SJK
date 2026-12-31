<?php

namespace App\Services;

use App\CaseStage;
use Illuminate\Validation\ValidationException;

class CaseWorkflowService
{
    /**
     * @return list<CaseStage>
     */
    public function allowedTargetStages(CaseStage $current): array
    {
        if ($current === CaseStage::Completed) {
            return [$current];
        }

        $next = $current->next();

        return $next !== null
            ? [$current, $next]
            : [$current];
    }

    public function assertCanTransition(CaseStage $current, CaseStage $target): void
    {
        if ($current === $target) {
            return;
        }

        if ($current === CaseStage::Completed) {
            throw ValidationException::withMessages([
                'stage' => 'Perkara yang sudah selesai tidak dapat diubah tahapnya.',
            ]);
        }

        $allowed = $this->allowedTargetStages($current);

        if (! in_array($target, $allowed, true)) {
            $expected = $current->next();

            throw ValidationException::withMessages([
                'stage' => $expected !== null
                    ? sprintf(
                        'Tahap tidak boleh dilewati. Hanya boleh maju ke "%s".',
                        $expected->label(),
                    )
                    : 'Perubahan tahap tidak diizinkan.',
            ]);
        }
    }
}
