<?php

namespace App\Enums;

/**
 * The palettes the design tokens define, in toggle order.
 * Mirrored by resources/js/lib/palette.ts — keep the two lists in sync.
 */
enum Palette: string
{
    case Steel = 'steel';
    case Terracotta = 'terracotta';
    case Forest = 'forest';

    /** The palette to render when the stored value is missing or unknown. */
    public const DEFAULT = self::Steel;

    /**
     * Resolve a plaintext cookie value to a known palette; anything else falls back to the default.
     *
     * @param  array<string, mixed>|string|null  $value  What Laravel's cookie bag can hand back.
     */
    public static function fromCookie(array|string|null $value): self
    {
        return is_string($value) ? (self::tryFrom($value) ?? self::DEFAULT) : self::DEFAULT;
    }
}
