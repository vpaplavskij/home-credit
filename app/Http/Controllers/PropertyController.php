<?php

namespace App\Http\Controllers;

use App\Http\Requests\PropertyUpdateRequest;
use App\Models\Property;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class PropertyController extends Controller
{
    /**
     * Show the my-home page with the user's property.
     */
    public function index(Request $request): Response
    {
        $property = $request->user()->property()->first();

        return Inertia::render('my-home', [
            'property' => $property ? $this->payload($property) : null,
        ]);
    }

    /**
     * Update the user's property details, creating it if none exists yet.
     */
    public function update(PropertyUpdateRequest $request): RedirectResponse
    {
        $property = $request->user()->property()->first();

        if ($property) {
            $property->update($request->validated());
        } else {
            $request->user()->property()->create($request->validated());
        }

        Inertia::flash('toast', ['type' => 'success', 'message' => __('Property updated.')]);

        return to_route('my-home');
    }

    /**
     * The property fields the frontend renders.
     *
     * @return array<string, mixed>
     */
    private function payload(Property $property): array
    {
        return [
            'id' => $property->id,
            'name' => $property->name,
            'address' => $property->address,
            'size_sqm' => $property->size_sqm,
            'beds' => $property->beds,
            'baths' => $property->baths,
            'purchased_at' => $property->purchased_at?->format('Y-m-d'),
            'owners' => $property->owners,
        ];
    }
}
