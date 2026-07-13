<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Discount;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class DiscountController extends Controller
{
    public function index(): Response
    {
        return Inertia::render('Admin/Discounts/Index', [
            'discounts' => Discount::orderByDesc('created_at')->get(),
        ]);
    }

    public function create(): Response
    {
        return Inertia::render('Admin/Discounts/Form', ['discount' => null]);
    }

    public function store(Request $request): RedirectResponse
    {
        Discount::create($this->validated($request));

        return redirect()->route('admin.discounts.index')->with('success', 'Code promo créé.');
    }

    public function edit(Discount $discount): Response
    {
        return Inertia::render('Admin/Discounts/Form', ['discount' => $discount]);
    }

    public function update(Request $request, Discount $discount): RedirectResponse
    {
        $discount->update($this->validated($request, $discount->id));

        return redirect()->route('admin.discounts.index')->with('success', 'Code promo mis à jour.');
    }

    public function destroy(Discount $discount): RedirectResponse
    {
        $discount->delete();

        return redirect()->route('admin.discounts.index')->with('success', 'Code promo supprimé.');
    }

    private function validated(Request $request, ?int $ignoreId = null): array
    {
        $request->merge(['code' => strtoupper((string) $request->input('code'))]);

        return $request->validate([
            'code' => 'required|string|max:50|unique:discounts,code,'.($ignoreId ?? 'NULL').',id',
            'type' => 'required|in:percent,fixed',
            'value' => 'required|numeric|min:0',
            'min_order' => 'nullable|numeric|min:0',
            'max_uses' => 'nullable|integer|min:1',
            'starts_at' => 'nullable|date',
            'ends_at' => 'nullable|date|after_or_equal:starts_at',
            'is_active' => 'boolean',
        ]);
    }
}
