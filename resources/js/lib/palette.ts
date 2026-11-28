/** The palettes the design tokens define, in toggle order. Mirrors App\Enums\Palette. */
export const PALETTES = ['steel', 'terracotta', 'forest'] as const;

export type Palette = (typeof PALETTES)[number];

/** The palette to use when nothing is stored. Mirrors Palette::DEFAULT. */
export const DEFAULT_PALETTE: Palette = PALETTES[0];

/** Unknown stored or cookie values fall back to the default palette. */
export function normalizePalette(value: string | null): Palette {
    return PALETTES.includes(value as Palette)
        ? (value as Palette)
        : DEFAULT_PALETTE;
}
