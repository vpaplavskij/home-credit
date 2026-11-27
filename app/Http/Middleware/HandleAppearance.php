<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\View;
use Symfony\Component\HttpFoundation\Cookie;
use Symfony\Component\HttpFoundation\Response;

class HandleAppearance
{
    /** Palettes the design tokens define, in toggle order. Mirrored by resources/js/lib/palette.ts. */
    public const PALETTES = ['steel', 'terracotta', 'forest'];

    /**
     * Handle an incoming request.
     *
     * @param  Closure(Request): (Response)  $next
     */
    public function handle(Request $request, Closure $next): Response
    {
        View::share('appearance', $request->cookie('appearance') ?? 'system');
        View::share('palette', self::normalizePalette($request->cookie('palette')));

        return $next($request);
    }

    /**
     * The palette to render; unknown cookie values fall back to steel.
     */
    public static function normalizePalette(mixed $value): string
    {
        if ($value instanceof Cookie) {
            $value = $value->getValue();
        }

        return is_string($value) && in_array($value, self::PALETTES, true)
            ? $value
            : self::PALETTES[0];
    }
}
