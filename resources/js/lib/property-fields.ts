import type { Property } from '@/types';

/**
 * One row of dialog fields: a single full-width field, or several sharing a
 * grid. Bounds here deliberately mirror PropertyUpdateRequest's constants —
 * native attributes catch obvious mistakes before a round-trip, the server
 * stays the source of truth.
 */
export type PropertyField = {
    name: keyof Property;
    label: string;
    type: 'text' | 'number' | 'date';
    required?: boolean;
    min?: number | string;
    max?: number | string;
    maxLength?: number;
};

const today = new Date().toISOString().slice(0, 10);

/** Mirrors PropertyUpdateRequest::PURCHASE_FLOOR_YEARS. */
const PURCHASE_FLOOR_YEARS = 50;

// Mirrors PropertyUpdateRequest::purchaseFloor(): today minus 50 years.
const purchaseFloor = new Date();
purchaseFloor.setFullYear(purchaseFloor.getFullYear() - PURCHASE_FLOOR_YEARS);

export const propertyFormRows: PropertyField[][] = [
    [
        {
            name: 'name',
            label: 'Property name',
            type: 'text',
            required: true,
            maxLength: 255,
        },
    ],
    [
        {
            name: 'address',
            label: 'Address',
            type: 'text',
            required: true,
            maxLength: 255,
        },
    ],
    [
        {
            name: 'size_sqm',
            label: 'Size (m²)',
            type: 'number',
            min: 10,
            max: 100000,
        },
        { name: 'beds', label: 'Beds', type: 'number', min: 0, max: 32 },
        { name: 'baths', label: 'Baths', type: 'number', min: 0, max: 32 },
    ],
    [
        {
            name: 'purchased_at',
            label: 'Purchased',
            type: 'date',
            min: purchaseFloor.toISOString().slice(0, 10),
            max: today,
        },
    ],
    [{ name: 'owners', label: 'Owners', type: 'text', maxLength: 255 }],
];
