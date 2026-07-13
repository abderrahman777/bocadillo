<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Agence;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class AgenceController extends Controller
{
    public function index(): Response
    {
        $agences = Agence::orderBy('id')->get()->map(fn (Agence $a) => [
            'id' => $a->id,
            'name' => $a->getTranslation('name', app()->getLocale()),
            'address' => $a->getTranslation('address', app()->getLocale()),
            'lat' => (float) $a->lat,
            'lng' => (float) $a->lng,
            'phone' => $a->phone,
            'is_active' => $a->is_active,
        ]);

        return Inertia::render('Admin/Agences/Index', ['agences' => $agences]);
    }

    public function create(): Response
    {
        return Inertia::render('Admin/Agences/Form', ['agence' => null]);
    }

    public function store(Request $request): RedirectResponse
    {
        $data = $this->validated($request);

        $agence = new Agence($this->plainAttributes($data));
        $agence->setTranslations('name', $data['name']);
        $agence->setTranslations('address', $data['address']);
        $agence->save();

        return redirect()->route('admin.agences.index')->with('success', 'Agence créée.');
    }

    public function edit(Agence $agence): Response
    {
        return Inertia::render('Admin/Agences/Form', [
            'agence' => [
                'id' => $agence->id,
                'name' => $agence->getTranslations('name'),
                'address' => $agence->getTranslations('address'),
                'lat' => (float) $agence->lat,
                'lng' => (float) $agence->lng,
                'phone' => $agence->phone,
                'is_active' => $agence->is_active,
            ],
        ]);
    }

    public function update(Request $request, Agence $agence): RedirectResponse
    {
        $data = $this->validated($request);

        $agence->fill($this->plainAttributes($data));
        $agence->setTranslations('name', $data['name']);
        $agence->setTranslations('address', $data['address']);
        $agence->save();

        return redirect()->route('admin.agences.index')->with('success', 'Agence mise à jour.');
    }

    public function destroy(Agence $agence): RedirectResponse
    {
        $agence->delete();

        return redirect()->route('admin.agences.index')->with('success', 'Agence supprimée.');
    }

    private function validated(Request $request): array
    {
        return $request->validate([
            'name.fr' => 'required|string|max:100',
            'name.ar' => 'required|string|max:100',
            'name.en' => 'required|string|max:100',
            'address.fr' => 'required|string|max:255',
            'address.ar' => 'required|string|max:255',
            'address.en' => 'required|string|max:255',
            'lat' => 'required|numeric|between:-90,90',
            'lng' => 'required|numeric|between:-180,180',
            'phone' => 'nullable|string|max:20',
            'is_active' => 'boolean',
        ]);
    }

    private function plainAttributes(array $data): array
    {
        return [
            'lat' => $data['lat'],
            'lng' => $data['lng'],
            'phone' => $data['phone'] ?? null,
            'is_active' => $data['is_active'] ?? true,
        ];
    }
}
