<?php

namespace App\Models;

use App\CaseStage;
use Database\Factories\LegalCaseStatusHistoryFactory;
use Illuminate\Database\Eloquent\Attributes\Fillable;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Support\Carbon;

/**
 * @property int $id
 * @property int $legal_case_id
 * @property string $from_stage
 * @property string $to_stage
 * @property string $notes
 * @property Carbon|null $created_at
 * @property Carbon|null $updated_at
 */
#[Fillable(['legal_case_id', 'from_stage', 'to_stage', 'notes'])]
class LegalCaseStatusHistory extends Model
{
    /** @use HasFactory<LegalCaseStatusHistoryFactory> */
    use HasFactory;

    /**
     * @return BelongsTo<LegalCase, $this>
     */
    public function legalCase(): BelongsTo
    {
        return $this->belongsTo(LegalCase::class);
    }

    public function fromStageLabel(): string
    {
        return CaseStage::from($this->from_stage)->label();
    }

    public function toStageLabel(): string
    {
        return CaseStage::from($this->to_stage)->label();
    }
}
