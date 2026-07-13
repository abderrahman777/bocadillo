<?php

namespace App\Services;

use App\Models\Product;
use App\Models\Formule;
use App\Models\OptionValue;
use App\Models\DeliveryZone;
use App\Models\Discount;

class PricingService
{
    public function computeItemPrice(string $type, int $id, array $selectedOptionValueIds = []): float
    {
        if ($type === 'formule') {
            $item = Formule::findOrFail($id);
            return (float) $item->price;
        }

        $item = Product::findOrFail($id);
        $base = (float) $item->price;

        if (!empty($selectedOptionValueIds)) {
            $delta = OptionValue::whereIn('id', $selectedOptionValueIds)
                ->whereHas('option', fn($q) => $q->where('product_id', $id))
                ->sum('price_delta');
            $base += (float) $delta;
        }

        return $base;
    }

    public function computeDeliveryFee(string $city): array
    {
        $zone = DeliveryZone::where('is_active', true)
            ->whereRaw('LOWER(city_match) = ?', [strtolower($city)])
            ->first();

        return [
            'zone' => $zone,
            'fee' => $zone ? (float) $zone->delivery_fee : 0.0,
            'min_order' => $zone ? (float) $zone->min_order : 0.0,
        ];
    }

    public function applyDiscount(string $code, float $subtotal): array
    {
        $discount = Discount::where('code', strtoupper($code))->first();

        if (!$discount || !$discount->isValid($subtotal)) {
            return ['discount' => 0.0, 'model' => null, 'error' => 'Code invalide ou expiré'];
        }

        return ['discount' => $discount->computeDiscount($subtotal), 'model' => $discount, 'error' => null];
    }
}
