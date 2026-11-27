<?php

namespace App\Http\Requests;

use Illuminate\Contracts\Validation\ValidationRule;
use Illuminate\Foundation\Http\FormRequest;

class DocumentRenameRequest extends FormRequest
{
    /** Max length of the document display name. */
    public const NAME_MAX = 255;

    /**
     * Authorize the request; the route already requires authentication
     * and the controller scopes the document to the current user.
     */
    public function authorize(): bool
    {
        return true;
    }

    /**
     * Get the validation rules that apply to the request.
     *
     * @return array<string, ValidationRule|array<mixed>|string>
     */
    public function rules(): array
    {
        return [
            'name' => ['required', 'string', 'max:'.self::NAME_MAX],
        ];
    }

    /**
     * Get the error messages for the defined validation rules.
     *
     * @return array<string, string>
     */
    public function messages(): array
    {
        return [
            'name.required' => 'Please give the document a name.',
            'name.max' => 'The document name can’t exceed '.self::NAME_MAX.' characters.',
        ];
    }
}
