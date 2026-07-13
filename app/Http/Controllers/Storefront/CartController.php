<?php

namespace App\Http\Controllers\Storefront;

use App\Http\Controllers\Controller;
use App\Models\Product;
use App\Services\CartService;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class CartController extends Controller
{
    public function __construct(private CartService $cart)
    {
    }

    public function index(): Response
    {
        return Inertia::render('Cart', [
            'cart' => $this->cart->summary(),
        ]);
    }

    public function add(Request $request): RedirectResponse
    {
        $data = $request->validate([
            'type' => 'required|in:product,formule',
            'id' => 'required|integer',
            'qty' => 'nullable|integer|min:1|max:20',
            'option_value_ids' => 'nullable|array',
            'option_value_ids.*' => 'integer',
        ]);

        if ($data['type'] === 'product') {
            $product = Product::with('options.values')->findOrFail($data['id']);

            foreach ($product->options as $option) {
                if (! $option->is_required) {
                    continue;
                }

                $selected = collect($data['option_value_ids'] ?? [])
                    ->intersect($option->values->pluck('id'))
                    ->isNotEmpty();

                if (! $selected) {
                    return back()->withErrors([
                        'option_value_ids' => __('messages.required_option', ['option' => $option->getTranslation('name', app()->getLocale())]),
                    ]);
                }
            }
        }

        $this->cart->add($data['type'], $data['id'], $data['qty'] ?? 1, $data['option_value_ids'] ?? []);

        return back()->with('success', __('cart.added'));
    }

    public function update(Request $request, string $key): RedirectResponse
    {
        $data = $request->validate(['qty' => 'required|integer|min:0|max:20']);

        $this->cart->updateQty($key, $data['qty']);

        return back();
    }

    public function remove(string $key): RedirectResponse
    {
        $this->cart->remove($key);

        return back();
    }
}
