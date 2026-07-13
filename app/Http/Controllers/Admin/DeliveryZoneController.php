<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\DeliveryZone;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class DeliveryZoneController extends Controller
{
    public function index(): Response
    {
        return Inertia::render('Admin/DeliveryZones/Index', [
            'zones' => DeliveryZone::orderBy('name')->get(),
        ]);
    }

    public function create(): Response
    {
        return Inertia::render('Admin/DeliveryZones/Form', ['zone' => null]);
    }

    public function store(Request $request): RedirectResponse
    {
        DeliveryZone::create($this->validated($request));

        return redirect()->route('admin.delivery-zones.index')->with('success', 'Zone créée.');
    }

    public function edit(DeliveryZone $deliveryZone): Response
    {
        return Inertia::render('Admin/DeliveryZones/Form', ['zone' => $deliveryZone]);
    }

    public function update(Request $request, DeliveryZone $deliveryZone): RedirectResponse
    {
        $deliveryZone->update($this->validated($request));

        return redirect()->route('admin.delivery-zones.index')->with('success', 'Zone mise à jour.');
    }

    public function destroy(DeliveryZone $deliveryZone): RedirectResponse
    {
        $deliveryZone->delete();

        return redirect()->route('admin.delivery-zones.index')->with('success', 'Zone supprimée.');
    }

    private function validated(Request $request): array
    {
        return $request->validate([
            'name' => 'required|string|max:100',
            'city_match' => 'required|string|max:100',
            'delivery_fee' => 'required|numeric|min:0',
            'min_order' => 'required|numeric|min:0',
            'is_active' => 'boolean',
        ]);
    }
}
