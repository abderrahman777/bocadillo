<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Setting;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class SettingController extends Controller
{
    private const KEYS = ['whatsapp_number', 'currency', 'opening_hours', 'tax_percent', 'min_order_global'];

    public function edit(): Response
    {
        $settings = collect(self::KEYS)->mapWithKeys(fn ($key) => [$key => Setting::get($key, '')]);

        return Inertia::render('Admin/Settings/Edit', ['settings' => $settings]);
    }

    public function update(Request $request): RedirectResponse
    {
        $data = $request->validate([
            'whatsapp_number' => 'required|string|max:20',
            'currency' => 'required|string|max:10',
            'opening_hours' => 'nullable|string|max:100',
            'tax_percent' => 'nullable|numeric|min:0|max:100',
            'min_order_global' => 'nullable|numeric|min:0',
        ]);

        foreach ($data as $key => $value) {
            Setting::set($key, (string) $value);
        }

        return back()->with('success', 'Paramètres mis à jour.');
    }
}
