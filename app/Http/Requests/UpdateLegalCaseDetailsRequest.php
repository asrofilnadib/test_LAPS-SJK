<?php

namespace App\Http\Requests;

use App\Models\LegalCase;
use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class UpdateLegalCaseDetailsRequest extends FormRequest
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
            'case_number' => [
                'required',
                'string',
                'max:50',
                Rule::unique('legal_cases', 'case_number')->ignore($legalCase->id),
            ],
            'title' => ['required', 'string', 'max:255'],
            'pic' => ['required', 'string', 'max:255'],
        ];
    }

    /**
     * @return array<string, string>
     */
    public function messages(): array
    {
        return [
            'case_number.unique' => 'Nomor perkara sudah digunakan.',
        ];
    }
}
