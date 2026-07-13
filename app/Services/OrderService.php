<?php

namespace App\Services;

use App\Models\Order;
use App\Models\OrderItem;
use App\Models\Product;
use App\Models\Formule;
use App\Models\Discount;
use App\Events\OrderPlaced;
use Illuminate\Support\Str;

class OrderService
{
    public function __construct(private PricingService $pricing) {}

    public function createOrder(array $data, ?int $userId): Order
    {
        $items = $data['items'];
        $subtotal = 0.0;
        $computedItems = [];

        foreach ($items as $item) {
            $type = $item['type'] ?? 'product';
            $optionValueIds = $item['option_value_ids'] ?? [];
            $qty = max(1, (int) ($item['qty'] ?? 1));

            $unitPrice = $this->pricing->computeItemPrice($type, $item['id'], $optionValueIds);
            $lineTotal = $unitPrice * $qty;
            $subtotal += $lineTotal;

            $model = $type === 'formule'
                ? Formule::find($item['id'])
                : Product::find($item['id']);

            $computedItems[] = [
                'item_type' => $type,
                'item_id' => $item['id'],
                'snapshot' => ['name' => $model?->getTranslations('name'), 'image' => $model?->image],
                'unit_price' => $unitPrice,
                'qty' => $qty,
                'options' => $this->resolveOptionLabels($optionValueIds),
                'line_total' => $lineTotal,
            ];
        }

        $deliveryFee = 0.0;
        $zoneId = null;
        if ($data['fulfillment_type'] === 'delivery') {
            $city = $data['address']['city'] ?? '';
            $zoneData = $this->pricing->computeDeliveryFee($city);
            $deliveryFee = $zoneData['fee'];
            $zoneId = $zoneData['zone']?->id;

            if ($zoneData['min_order'] > 0 && $subtotal < $zoneData['min_order']) {
                throw new \InvalidArgumentException("Commande minimum: {$zoneData['min_order']} DH");
            }
        }

        $discountAmount = 0.0;
        $discountModel = null;
        if (!empty($data['discount_code'])) {
            $result = $this->pricing->applyDiscount($data['discount_code'], $subtotal);
            if ($result['error']) throw new \InvalidArgumentException($result['error']);
            $discountAmount = $result['discount'];
            $discountModel = $result['model'];
        }

        $total = max(0, $subtotal + $deliveryFee - $discountAmount);

        $order = Order::create([
            'code' => strtoupper(Str::random(8)),
            'user_id' => $userId,
            'guest_name' => $data['guest_name'] ?? null,
            'guest_phone' => $data['guest_phone'] ?? null,
            'guest_email' => $data['guest_email'] ?? null,
            'fulfillment_type' => $data['fulfillment_type'],
            'agence_id' => $data['agence_id'] ?? null,
            'zone_id' => $zoneId,
            'address_snapshot' => $data['address'] ?? null,
            'subtotal' => $subtotal,
            'delivery_fee' => $deliveryFee,
            'discount' => $discountAmount,
            'total' => $total,
            'discount_code' => $data['discount_code'] ?? null,
            'payment_method' => $data['payment_method'],
            'payment_status' => 'pending',
            'status' => 'received',
            'locale' => app()->getLocale(),
            'notes' => $data['notes'] ?? null,
        ]);

        foreach ($computedItems as $ci) {
            $order->items()->create($ci);
        }

        if ($discountModel) {
            $discountModel->increment('used_count');
        }

        event(new OrderPlaced($order));

        return $order;
    }

    private function resolveOptionLabels(array $ids): array
    {
        if (empty($ids)) return [];
        return \App\Models\OptionValue::whereIn('id', $ids)
            ->get()
            ->map(fn($v) => ['id' => $v->id, 'label' => $v->getTranslations('label'), 'price_delta' => $v->price_delta])
            ->toArray();
    }
}
