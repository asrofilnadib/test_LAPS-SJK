<?php

namespace App\Http\Requests;

use App\CaseStage;
use App\Models\LegalCase;
use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;
use Illuminate\Validation\Rules\Enum;

class UpdateLegalCaseStatusRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    /**
     * @return array<string, mixed>
     */
    public function rules(): array
    {
        /** @var LegalCase $legalCase */
        $legalCase = $this->route('legalCase');

        return [
            'stage' => ['required', new Enum(CaseStage::class)],
            'pic' => ['required', 'string', 'max:255'],
            'notes' => [
                Rule::requiredIf(fn (): bool => $this->stageChanged($legalCase)),
                'nullable',
                'string',
                'max:1000',
            ],
        ];
    }

    /**
     * @return array<string, string>
     */
    public function messages(): array
    {
        return [
            'notes.required' => 'Catatan wajib diisi saat mengubah tahap perkara.',
        ];
    }

    private function stageChanged(LegalCase $legalCase): bool
    {
        $targetStage = CaseStage::from($this->string('stage')->toString());

        return $legalCase->stage !== $targetStage;
    }
}
