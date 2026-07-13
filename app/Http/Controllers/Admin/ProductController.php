<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Category;
use App\Models\OptionValue;
use App\Models\Product;
use App\Models\ProductOption;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Inertia\Inertia;
use Inertia\Response;

class ProductController extends Controller
{
    public function index(): Response
    {
        $products = Product::with('category')->orderBy('sort_order')->get()->map(fn (Product $p) => [
            'id' => $p->id,
            'slug' => $p->slug,
            'name' => $p->getTranslation('name', app()->getLocale()),
            'category' => $p->category?->getTranslation('name', app()->getLocale()),
            'price' => (float) $p->price,
            'image_url' => $p->image_url,
            'is_available' => $p->is_available,
            'is_featured' => $p->is_featured,
        ]);

        return Inertia::render('Admin/Products/Index', ['products' => $products]);
    }

    public function create(): Response
    {
        return Inertia::render('Admin/Products/Form', [
            'product' => null,
            'categories' => Category::orderBy('sort_order')->get(['id', 'name', 'slug'])->map(fn ($c) => [
                'id' => $c->id, 'name' => $c->getTranslation('name', app()->getLocale()),
            ]),
        ]);
    }

    public function store(Request $request): RedirectResponse
    {
        $data = $this->validated($request);

        DB::transaction(function () use ($data, $request) {
            $product = new Product($this->plainAttributes($data));
            $product->image = $this->resolveImage($request);
            $product->setTranslations('name', $data['name']);
            $product->setTranslations('description', $data['description'] ?? []);
            $product->setTranslations('ingredients', $data['ingredients'] ?? []);
            $product->save();

            $this->syncOptions($product, $data['options'] ?? []);
        });

        return redirect()->route('admin.products.index')->with('success', 'Produit créé.');
    }

    public function edit(Product $product): Response
    {
        $product->load('options.values');

        return Inertia::render('Admin/Products/Form', [
            'product' => [
                'id' => $product->id,
                'slug' => $product->slug,
                'category_id' => $product->category_id,
                'name' => $product->getTranslations('name'),
                'description' => $product->getTranslations('description'),
                'ingredients' => $product->getTranslations('ingredients'),
                'price' => (float) $product->price,
                'image_url' => $product->image_url,
                'is_available' => $product->is_available,
                'is_featured' => $product->is_featured,
                'sort_order' => $product->sort_order,
                'options' => $product->options->map(fn (ProductOption $o) => [
                    'id' => $o->id,
                    'name' => $o->getTranslations('name'),
                    'type' => $o->type,
                    'is_required' => $o->is_required,
                    'values' => $o->values->map(fn (OptionValue $v) => [
                        'id' => $v->id,
                        'label' => $v->getTranslations('label'),
                        'price_delta' => (float) $v->price_delta,
                    ]),
                ]),
            ],
            'categories' => Category::orderBy('sort_order')->get(['id', 'name'])->map(fn ($c) => [
                'id' => $c->id, 'name' => $c->getTranslation('name', app()->getLocale()),
            ]),
        ]);
    }

    public function update(Request $request, Product $product): RedirectResponse
    {
        $data = $this->validated($request, $product->id);

        DB::transaction(function () use ($data, $request, $product) {
            $product->fill($this->plainAttributes($data));

            $newImage = $this->resolveImage($request);
            if ($newImage) {
                $product->image = $newImage;
            }

            $product->setTranslations('name', $data['name']);
            $product->setTranslations('description', $data['description'] ?? []);
            $product->setTranslations('ingredients', $data['ingredients'] ?? []);
            $product->save();

            $this->syncOptions($product, $data['options'] ?? []);
        });

        return redirect()->route('admin.products.index')->with('success', 'Produit mis à jour.');
    }

    public function destroy(Product $product): RedirectResponse
    {
        $product->delete();

        return redirect()->route('admin.products.index')->with('success', 'Produit supprimé.');
    }

    private function syncOptions(Product $product, array $options): void
    {
        // Replace-all strategy: simplest way to keep option/value sets consistent with the form payload.
        $product->options()->delete();

        foreach ($options as $i => $opt) {
            $option = new ProductOption([
                'product_id' => $product->id,
                'type' => $opt['type'] === 'multi' ? 'multi' : 'single',
                'is_required' => (bool) ($opt['is_required'] ?? false),
                'sort_order' => $i,
            ]);
            $option->setTranslations('name', $opt['name']);
            $option->save();

            foreach ($opt['values'] ?? [] as $j => $val) {
                $value = new OptionValue([
                    'product_option_id' => $option->id,
                    'price_delta' => $val['price_delta'] ?? 0,
                    'sort_order' => $j,
                ]);
                $value->setTranslations('label', $val['label']);
                $value->save();
            }
        }
    }

    private function resolveImage(Request $request): ?string
    {
        if ($request->hasFile('image')) {
            return $request->file('image')->store('products', 'public');
        }

        return $request->filled('image_url') ? $request->input('image_url') : null;
    }

    private function validated(Request $request, ?int $ignoreId = null): array
    {
        return $request->validate([
            'category_id' => 'required|exists:categories,id',
            'slug' => 'required|string|max:150|alpha_dash|unique:products,slug,'.($ignoreId ?? 'NULL').',id',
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
            'options' => 'nullable|array',
            'options.*.name.fr' => 'required|string|max:100',
            'options.*.name.ar' => 'required|string|max:100',
            'options.*.name.en' => 'required|string|max:100',
            'options.*.type' => 'required|in:single,multi',
            'options.*.is_required' => 'boolean',
            'options.*.values' => 'required|array|min:1',
            'options.*.values.*.label.fr' => 'required|string|max:100',
            'options.*.values.*.label.ar' => 'required|string|max:100',
            'options.*.values.*.label.en' => 'required|string|max:100',
            'options.*.values.*.price_delta' => 'nullable|numeric',
        ]);
    }

    private function plainAttributes(array $data): array
    {
        return [
            'category_id' => $data['category_id'],
            'slug' => $data['slug'],
            'price' => $data['price'],
            'is_available' => $data['is_available'] ?? true,
            'is_featured' => $data['is_featured'] ?? false,
            'sort_order' => $data['sort_order'] ?? 0,
        ];
    }
}
