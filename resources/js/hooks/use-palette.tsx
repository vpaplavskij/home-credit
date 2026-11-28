import { usePage } from '@inertiajs/react';
import { useSyncExternalStore } from 'react';
import { getCookieValue, setCookie } from '@/lib/cookie';
import { DEFAULT_PALETTE, normalizePalette, type Palette } from '@/lib/palette';

export type { Palette };

export type UsePaletteReturn = {
    readonly palette: Palette;
    readonly updatePalette: (palette: Palette) => void;
};

const listeners = new Set<() => void>();
let currentPalette: Palette = DEFAULT_PALETTE;

/** The palette the browser stored in the cookie — the only palette store. */
const getStoredPalette = (): Palette =>
    normalizePalette(getCookieValue('palette'));

const applyPalette = (palette: Palette): void => {
    if (typeof document === 'undefined') {
        return;
    }

    document.documentElement.dataset.palette = palette;
};

const subscribe = (callback: () => void) => {
    listeners.add(callback);

    return () => listeners.delete(callback);
};

const notify = (): void => listeners.forEach((listener) => listener());

export function initializePalette(): void {
    if (typeof window === 'undefined') {
        return;
    }

    currentPalette = getStoredPalette();
    applyPalette(currentPalette);
}

export function usePalette(): UsePaletteReturn {
    const { props } = usePage<{ palette?: string }>();

    const palette: Palette = useSyncExternalStore(
        subscribe,
        () => currentPalette,
        // Same store as the client snapshot: HandleAppearance reads the palette
        // cookie server-side and shares the normalized value, so SSR markup and
        // hydration resolve the same palette.
        () => normalizePalette(props.palette ?? getCookieValue('palette')),
    );

    const updatePalette = (next: Palette): void => {
        currentPalette = next;

        // The cookie is what SSR reads, so it is the only thing to write.
        setCookie('palette', next);

        applyPalette(next);
        notify();
    };

    return { palette, updatePalette } as const;
}
