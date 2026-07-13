<?php

namespace App\Http\Controllers\Storefront;

use App\Http\Controllers\Controller;
use App\Http\Resources\FormuleResource;
use App\Http\Resources\ProductResource;
use App\Models\Category;
use App\Models\Formule;
use App\Models\Product;
use Inertia\Inertia;
use Inertia\Response;
use Symfony\Component\HttpFoundation\Response as HttpResponse;

class MenuController extends Controller
{
    public function index(): Response
    {
        $locale = app()->getLocale();

        $sections = Category::where('is_active', true)
            ->orderBy('sort_order')
            ->get()
            ->map(function (Category $category) use ($locale) {
                if ($category->slug === 'formules') {
                    $items = Formule::where('is_available', true)->orderBy('sort_order')->get();
                    $items = FormuleResource::collection($items)->resolve();
                } else {
                    $items = $category->products()
                        ->where('is_available', true)
                        ->with('options.values')
                        ->orderBy('sort_order')
                        ->get();
                    $items = ProductResource::collection($items)->resolve();
                }

                return [
                    'id' => $category->id,
                    'slug' => $category->slug,
                    'name' => $category->getTranslation('name', $locale),
                    'items' => $items,
                ];
            });

        return Inertia::render('Menu/Index', [
            'sections' => $sections,
        ]);
    }

    public function show(string $slug): Response
    {
        $product = Product::where('slug', $slug)
            ->where('is_available', true)
            ->with(['category', 'options.values'])
            ->first();

        if ($product) {
            $related = Product::where('category_id', $product->category_id)
                ->where('id', '!=', $product->id)
                ->where('is_available', true)
                ->orderBy('sort_order')
                ->limit(4)
                ->get();

            return Inertia::render('Menu/Show', [
                'item' => (new ProductResource($product))->resolve(),
                'related' => ProductResource::collection($related)->resolve(),
            ]);
        }

        $formule = Formule::where('slug', $slug)
            ->where('is_available', true)
            ->with('products')
            ->first();

        if ($formule) {
            $related = Formule::where('id', '!=', $formule->id)
                ->where('is_available', true)
                ->orderBy('sort_order')
                ->limit(4)
                ->get();

            return Inertia::render('Menu/Show', [
                'item' => (new FormuleResource($formule))->resolve(),
                'related' => FormuleResource::collection($related)->resolve(),
            ]);
        }

        abort(HttpResponse::HTTP_NOT_FOUND);
    }
}
