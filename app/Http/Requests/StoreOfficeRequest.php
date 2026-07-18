<?php

namespace App\Http\Requests;

use App\Models\Office;
use Illuminate\Contracts\Validation\ValidationRule;
use Illuminate\Foundation\Http\FormRequest;

class StoreOfficeRequest extends FormRequest
{
    /**
     * Determine if the user is authorized to make this request.
     */
    public function authorize(): bool
    {
        return $this->user()?->can('create', Office::class) ?? false;
    }

    /**
     * Get the validation rules that apply to the request.
     *
     * @return array<string, ValidationRule|array<mixed>|string>
     */
    public function rules(): array
    {
        return [
            'name' => ['required', 'string', 'max:255'],
            'acronym' => ['required', 'string', 'max:30', 'unique:offices,acronym'],
            'parent_id' => ['nullable', 'integer', 'exists:offices,id'],
            'is_active' => ['required', 'boolean'],
        ];
    }
}
