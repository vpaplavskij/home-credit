import { usePage } from '@inertiajs/react';
import { useSyncExternalStore } from 'react';
import { setCookie } from '@/lib/cookie';
import { normalizePalette, type Palette } from '@/lib/palette';

export type { Palette };

export type UsePaletteReturn = {
    readonly palette: Palette;
    readonly updatePalette: (palette: Palette) => void;
};

const listeners = new Set<() => void>();
let currentPalette: Palette = 'steel';

const getStoredPalette = (): Palette => {
    if (typeof window === 'undefined') {
        return 'steel';
    }

    return normalizePalette(localStorage.getItem('palette'));
};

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
    // During SSR, resolve from the shared prop (HandleInertiaRequests reads the
    // cookie server-side) so the snapshot matches the rendered data-palette.
    const { props } = usePage<{ palette?: string }>();

    const palette: Palette = useSyncExternalStore(
        subscribe,
        () => currentPalette,
        () => normalizePalette(props.palette ?? null),
    );

    const updatePalette = (next: Palette): void => {
        currentPalette = next;

        // Store in localStorage for client-side persistence...
        localStorage.setItem('palette', next);

        // Store in cookie for SSR...
        setCookie('palette', next);

        applyPalette(next);
        notify();
    };

    return { palette, updatePalette } as const;
}
