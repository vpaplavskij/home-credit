<?php

namespace Tests\Feature;

use App\Enums\Palette;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class AppearanceTest extends TestCase
{
    use RefreshDatabase;

    /**
     * The browser stores the palette as a plaintext cookie (bootstrap/app.php
     * excludes it from cookie encryption), so tests send it unencrypted too.
     */
    public function test_palette_cookie_is_applied_in_server_rendered_html(): void
    {
        $response = $this->withUnencryptedCookies(['palette' => 'forest'])->get('/');

        $response->assertSee('data-palette="forest"', false);
    }

    public function test_unknown_palette_falls_back_to_the_default(): void
    {
        $response = $this->withUnencryptedCookies(['palette' => 'bogus'])->get('/');

        $response->assertSee('data-palette="'.Palette::DEFAULT->value.'"', false);
    }

    public function test_missing_palette_cookie_falls_back_to_the_default(): void
    {
        $response = $this->get('/');

        $response->assertSee('data-palette="'.Palette::DEFAULT->value.'"', false);
    }

    public function test_palette_is_shared_as_an_inertia_prop(): void
    {
        $response = $this->withUnencryptedCookies(['palette' => 'terracotta'])->get('/');

        $response->assertViewHas(
            'page',
            fn (array $page) => $page['props']['palette'] === 'terracotta'
        );
    }

    public function test_unknown_palette_falls_back_to_the_default_in_the_shared_prop(): void
    {
        $response = $this->withUnencryptedCookies(['palette' => 'bogus'])->get('/');

        $response->assertViewHas(
            'page',
            fn (array $page) => $page['props']['palette'] === Palette::DEFAULT->value
        );
    }
}
