/** The palettes the design tokens define, in toggle order. Mirrors HandleAppearance::PALETTES. */
export const PALETTES = ['steel', 'terracotta', 'forest'] as const;

export type Palette = (typeof PALETTES)[number];

/** Unknown stored or cookie values fall back to steel. */
export function normalizePalette(value: string | null): Palette {
    return PALETTES.includes(value as Palette) ? (value as Palette) : 'steel';
}
