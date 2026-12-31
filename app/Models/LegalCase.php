<?php

namespace App\Models;

use App\CaseStage;
use Database\Factories\LegalCaseFactory;
use Illuminate\Database\Eloquent\Attributes\Fillable;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Support\Carbon;

/**
 * @property int $id
 * @property string $case_number
 * @property string $title
 * @property CaseStage $stage
 * @property string $pic
 * @property Carbon|null $created_at
 * @property Carbon|null $updated_at
 */
#[Fillable(['case_number', 'title', 'stage', 'pic'])]
class LegalCase extends Model
{
    /** @use HasFactory<LegalCaseFactory> */
    use HasFactory;

    /**
     * @return array<string, string>
     */
    protected function casts(): array
    {
        return [
            'stage' => CaseStage::class,
        ];
    }

    /**
     * @return HasMany<LegalCaseStatusHistory, $this>
     */
    public function statusHistories(): HasMany
    {
        return $this->hasMany(LegalCaseStatusHistory::class)->latest();
    }
}
