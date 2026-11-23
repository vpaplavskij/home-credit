<?php

namespace App\Http\Requests;

use Illuminate\Contracts\Validation\ValidationRule;
use Illuminate\Foundation\Http\FormRequest;

class PropertyUpdateRequest extends FormRequest
{
    /** Smallest plausible home size, in square metres. */
    public const SIZE_MIN = 10;

    /** Largest size we accept, in square metres. */
    public const SIZE_MAX = 100000;

    /** Highest bed/bath count we accept. */
    public const ROOMS_MAX = 32;

    /** Max length of the free-text fields. */
    public const STRING_MAX = 255;

    /** Years back the purchase date may reach, mirroring the dialog's min. */
    public const PURCHASE_FLOOR_YEARS = 50;

    /**
     * Authorize the request; the route already requires authentication.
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
            'name' => ['required', 'string', 'max:'.self::STRING_MAX],
            'address' => ['required', 'string', 'max:'.self::STRING_MAX],
            'size_sqm' => [
                'nullable',
                'integer',
                'min:'.self::SIZE_MIN,
                'max:'.self::SIZE_MAX,
            ],
            'beds' => ['nullable', 'integer', 'min:0', 'max:'.self::ROOMS_MAX],
            'baths' => ['nullable', 'integer', 'min:0', 'max:'.self::ROOMS_MAX],
            'purchased_at' => [
                'nullable',
                'date',
                'before_or_equal:today',
                'after_or_equal:'.self::purchaseFloor(),
            ],
            'owners' => ['nullable', 'string', 'max:'.self::STRING_MAX],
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
            'name.required' => 'Please give your property a name.',
            'address.required' => 'The property address is required.',
            'size_sqm.min' => 'Size must be at least '.self::SIZE_MIN.' m².',
            'size_sqm.max' => 'Size can’t exceed '.number_format(self::SIZE_MAX).' m².',
            'beds.max' => 'Beds can’t exceed '.self::ROOMS_MAX.'.',
            'baths.max' => 'Baths can’t exceed '.self::ROOMS_MAX.'.',
            'purchased_at.before_or_equal' => 'Purchase date can’t be in the future.',
            'purchased_at.after_or_equal' => 'Purchase date can’t be more than '.self::PURCHASE_FLOOR_YEARS.' years ago.',
        ];
    }

    /**
     * The earliest purchase date we accept, as a Y-m-d string.
     */
    public static function purchaseFloor(): string
    {
        return now()->subYears(self::PURCHASE_FLOOR_YEARS)->format('Y-m-d');
    }
}
