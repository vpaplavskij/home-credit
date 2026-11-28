<?php

namespace App\Http\Middleware;

use App\Enums\Palette;
use Closure;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\View;
use Symfony\Component\HttpFoundation\Response;

class HandleAppearance
{
    /**
     * Handle an incoming request.
     *
     * @param  Closure(Request): (Response)  $next
     */
    public function handle(Request $request, Closure $next): Response
    {
        View::share('appearance', $request->cookie('appearance') ?? 'system');
        View::share('palette', self::paletteFromRequest($request)->value);

        return $next($request);
    }

    /**
     * The palette to render, read once from the request's plaintext palette cookie.
     *
     * Shared by the blade template (via View::share) and HandleInertiaRequests, so
     * SSR markup and the React client snapshot resolve from the same cookie.
     */
    public static function paletteFromRequest(Request $request): Palette
    {
        return Palette::fromCookie($request->cookie('palette'));
    }
}
