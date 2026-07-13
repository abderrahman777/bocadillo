<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Category;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class CategoryController extends Controller
{
    public function index(): Response
    {
        $categories = Category::withCount('products')->orderBy('sort_order')->get()->map(fn (Category $c) => [
            'id' => $c->id,
            'slug' => $c->slug,
            'name' => $c->getTranslations('name'),
            'sort_order' => $c->sort_order,
            'is_active' => $c->is_active,
            'products_count' => $c->products_count,
        ]);

        return Inertia::render('Admin/Categories/Index', ['categories' => $categories]);
    }

    public function create(): Response
    {
        return Inertia::render('Admin/Categories/Form', ['category' => null]);
    }

    public function store(Request $request): RedirectResponse
    {
        $data = $this->validated($request);

        $category = new Category($this->plainAttributes($data));
        $category->setTranslations('name', $data['name']);
        $category->save();

        return redirect()->route('admin.categories.index')->with('success', 'Catégorie créée.');
    }

    public function edit(Category $category): Response
    {
        return Inertia::render('Admin/Categories/Form', [
            'category' => [
                'id' => $category->id,
                'slug' => $category->slug,
                'name' => $category->getTranslations('name'),
                'sort_order' => $category->sort_order,
                'is_active' => $category->is_active,
            ],
        ]);
    }

    public function update(Request $request, Category $category): RedirectResponse
    {
        $data = $this->validated($request, $category->id);

        $category->fill($this->plainAttributes($data));
        $category->setTranslations('name', $data['name']);
        $category->save();

        return redirect()->route('admin.categories.index')->with('success', 'Catégorie mise à jour.');
    }

    public function destroy(Category $category): RedirectResponse
    {
        if ($category->products()->exists()) {
            return back()->withErrors(['category' => 'Impossible de supprimer une catégorie contenant des produits.']);
        }

        $category->delete();

        return redirect()->route('admin.categories.index')->with('success', 'Catégorie supprimée.');
    }

    private function validated(Request $request, ?int $ignoreId = null): array
    {
        return $request->validate([
            'slug' => 'required|string|max:100|alpha_dash|unique:categories,slug,'.($ignoreId ?? 'NULL').',id',
            'name.fr' => 'required|string|max:100',
            'name.ar' => 'required|string|max:100',
            'name.en' => 'required|string|max:100',
            'sort_order' => 'nullable|integer|min:0',
            'is_active' => 'boolean',
        ]);
    }

    private function plainAttributes(array $data): array
    {
        return [
            'slug' => $data['slug'],
            'sort_order' => $data['sort_order'] ?? 0,
            'is_active' => $data['is_active'] ?? true,
        ];
    }
}
