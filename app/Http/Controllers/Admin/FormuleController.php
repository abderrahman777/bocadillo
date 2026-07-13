<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Formule;
use App\Models\Product;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Inertia\Inertia;
use Inertia\Response;

class FormuleController extends Controller
{
    public function index(): Response
    {
        $formules = Formule::orderBy('sort_order')->get()->map(fn (Formule $f) => [
            'id' => $f->id,
            'slug' => $f->slug,
            'name' => $f->getTranslation('name', app()->getLocale()),
            'price' => (float) $f->price,
            'image_url' => $f->image_url,
            'is_available' => $f->is_available,
            'is_featured' => $f->is_featured,
        ]);

        return Inertia::render('Admin/Formules/Index', ['formules' => $formules]);
    }

    public function create(): Response
    {
        return Inertia::render('Admin/Formules/Form', [
            'formule' => null,
            'products' => $this->productOptions(),
        ]);
    }

    public function store(Request $request): RedirectResponse
    {
        $data = $this->validated($request);

        DB::transaction(function () use ($data, $request) {
            $formule = new Formule($this->plainAttributes($data));
            $formule->image = $this->resolveImage($request);
            $formule->setTranslations('name', $data['name']);
            $formule->setTranslations('description', $data['description'] ?? []);
            $formule->setTranslations('ingredients', $data['ingredients'] ?? []);
            $formule->save();

            $formule->products()->sync($data['product_ids'] ?? []);
        });

        return redirect()->route('admin.formules.index')->with('success', 'Formule créée.');
    }

    public function edit(Formule $formule): Response
    {
        $formule->load('products');

        return Inertia::render('Admin/Formules/Form', [
            'formule' => [
                'id' => $formule->id,
                'slug' => $formule->slug,
                'name' => $formule->getTranslations('name'),
                'description' => $formule->getTranslations('description'),
                'ingredients' => $formule->getTranslations('ingredients'),
                'price' => (float) $formule->price,
                'image_url' => $formule->image_url,
                'is_available' => $formule->is_available,
                'is_featured' => $formule->is_featured,
                'sort_order' => $formule->sort_order,
                'product_ids' => $formule->products->pluck('id'),
            ],
            'products' => $this->productOptions(),
        ]);
    }

    public function update(Request $request, Formule $formule): RedirectResponse
    {
        $data = $this->validated($request, $formule->id);

        DB::transaction(function () use ($data, $request, $formule) {
            $formule->fill($this->plainAttributes($data));

            $newImage = $this->resolveImage($request);
            if ($newImage) {
                $formule->image = $newImage;
            }

            $formule->setTranslations('name', $data['name']);
            $formule->setTranslations('description', $data['description'] ?? []);
            $formule->setTranslations('ingredients', $data['ingredients'] ?? []);
            $formule->save();

            $formule->products()->sync($data['product_ids'] ?? []);
        });

        return redirect()->route('admin.formules.index')->with('success', 'Formule mise à jour.');
    }

    public function destroy(Formule $formule): RedirectResponse
    {
        $formule->delete();

        return redirect()->route('admin.formules.index')->with('success', 'Formule supprimée.');
    }

    private function productOptions()
    {
        return Product::orderBy('sort_order')->get(['id', 'name'])->map(fn (Product $p) => [
            'id' => $p->id, 'name' => $p->getTranslation('name', app()->getLocale()),
        ]);
    }

    private function resolveImage(Request $request): ?string
    {
        if ($request->hasFile('image')) {
            return $request->file('image')->store('formules', 'public');
        }

        return $request->filled('image_url') ? $request->input('image_url') : null;
    }

    private function validated(Request $request, ?int $ignoreId = null): array
    {
        return $request->validate([
            'slug' => 'required|string|max:150|alpha_dash|unique:formules,slug,'.($ignoreId ?? 'NULL').',id',
            'name.fr' => 'required|string|max:150',
            'name.ar' => 'required|string|max:150',
            'name.en' => 'required|string|max:150',
            'description.fr' => 'nullable|string|max:1000',
            'description.ar' => 'nullable|string|max:1000',
            'description.en' => 'nullable|string|max:1000',
            'ingredients.fr' => 'nullable|string|max:500',
            'ingredients.ar' => 'nullable|string|max:500',
            'ingredients.en' => 'nullable|string|max:500',
            'price' => 'required|numeric|min:0',
            'image' => 'nullable|image|max:4096',
            'image_url' => 'nullable|string|max:2000',
            'is_available' => 'boolean',
            'is_featured' => 'boolean',
            'sort_order' => 'nullable|integer|min:0',
            'product_ids' => 'nullable|array',
            'product_ids.*' => 'exists:products,id',
        ]);
    }

    private function plainAttributes(array $data): array
    {
        return [
            'slug' => $data['slug'],
            'price' => $data['price'],
            'is_available' => $data['is_available'] ?? true,
            'is_featured' => $data['is_featured'] ?? false,
            'sort_order' => $data['sort_order'] ?? 0,
        ];
    }
}
