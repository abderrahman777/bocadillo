<?php

namespace App\Services;

use App\Models\Formule;
use App\Models\OptionValue;
use App\Models\Product;
use Illuminate\Support\Facades\Session;

class CartService
{
    private const SESSION_KEY = 'cart';

    public function __construct(private PricingService $pricing)
    {
    }

    /**
     * Raw cart lines as stored in session: [key => ['type','id','qty','option_value_ids']]
     */
    public function raw(): array
    {
        return Session::get(self::SESSION_KEY, []);
    }

    public function add(string $type, int $id, int $qty, array $optionValueIds = []): void
    {
        $type = $type === 'formule' ? 'formule' : 'product';
        sort($optionValueIds);
        $key = $type.':'.$id.':'.implode(',', $optionValueIds);

        $cart = $this->raw();

        if (isset($cart[$key])) {
            $cart[$key]['qty'] += $qty;
        } else {
            $cart[$key] = [
                'type' => $type,
                'id' => $id,
                'qty' => $qty,
                'option_value_ids' => $optionValueIds,
            ];
        }

        Session::put(self::SESSION_KEY, $cart);
    }

    public function updateQty(string $key, int $qty): void
    {
        $cart = $this->raw();

        if (! isset($cart[$key])) {
            return;
        }

        if ($qty < 1) {
            unset($cart[$key]);
        } else {
            $cart[$key]['qty'] = $qty;
        }

        Session::put(self::SESSION_KEY, $cart);
    }

    public function remove(string $key): void
    {
        $cart = $this->raw();
        unset($cart[$key]);
        Session::put(self::SESSION_KEY, $cart);
    }

    public function clear(): void
    {
        Session::forget(self::SESSION_KEY);
    }

    public function count(): int
    {
        return array_sum(array_column($this->raw(), 'qty'));
    }

    /**
     * Fully hydrated + priced cart for display (cart page, header badge, checkout).
     */
    public function summary(): array
    {
        $lines = [];
        $subtotal = 0.0;

        foreach ($this->raw() as $key => $line) {
            $model = $line['type'] === 'formule'
                ? Formule::find($line['id'])
                : Product::find($line['id']);

            if (! $model) {
                continue;
            }

            $unitPrice = $this->pricing->computeItemPrice($line['type'], $line['id'], $line['option_value_ids']);
            $lineTotal = $unitPrice * $line['qty'];
            $subtotal += $lineTotal;

            $options = [];
            if (! empty($line['option_value_ids'])) {
                $options = OptionValue::whereIn('id', $line['option_value_ids'])
                    ->get()
                    ->map(fn (OptionValue $v) => [
                        'id' => $v->id,
                        'label' => $v->getTranslation('label', app()->getLocale()),
                        'price_delta' => (float) $v->price_delta,
                    ])->values()->all();
            }

            $lines[] = [
                'key' => $key,
                'type' => $line['type'],
                'id' => $line['id'],
                'name' => $model->getTranslation('name', app()->getLocale()),
                'slug' => $model->slug,
                'image_url' => $model->image_url,
                'qty' => $line['qty'],
                'unit_price' => $unitPrice,
                'line_total' => $lineTotal,
                'options' => $options,
            ];
        }

        return [
            'lines' => $lines,
            'count' => array_sum(array_column($lines, 'qty')),
            'subtotal' => round($subtotal, 2),
        ];
    }
}
