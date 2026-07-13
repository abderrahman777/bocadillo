<?php

namespace App\Http\Resources;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class OrderResource extends JsonResource
{
    public function toArray(Request $request): array
    {
        $locale = app()->getLocale();

        return [
            'id' => $this->id,
            'code' => $this->code,
            'status' => $this->status,
            'payment_method' => $this->payment_method,
            'payment_status' => $this->payment_status,
            'fulfillment_type' => $this->fulfillment_type,
            'contact_name' => $this->contact_name,
            'contact_phone' => $this->contact_phone,
            'guest_email' => $this->guest_email,
            'address' => $this->address_snapshot,
            'agence' => $this->whenLoaded('agence', fn () => $this->agence ? [
                'id' => $this->agence->id,
                'name' => $this->agence->getTranslation('name', $locale),
                'address' => $this->agence->getTranslation('address', $locale),
                'lat' => (float) $this->agence->lat,
                'lng' => (float) $this->agence->lng,
            ] : null),
            'subtotal' => (float) $this->subtotal,
            'delivery_fee' => (float) $this->delivery_fee,
            'discount' => (float) $this->discount,
            'total' => (float) $this->total,
            'notes' => $this->notes,
            'created_at' => $this->created_at?->toIso8601String(),
            'items' => $this->whenLoaded('items', fn () => $this->items->map(fn ($item) => [
                'id' => $item->id,
                'name' => $item->snapshot['name'][$locale] ?? $item->snapshot['name']['fr'] ?? '—',
                'image' => $item->snapshot['image'] ?? null,
                'qty' => $item->qty,
                'unit_price' => (float) $item->unit_price,
                'line_total' => (float) $item->line_total,
                'options' => collect($item->options ?? [])->map(fn ($o) => [
                    'label' => $o['label'][$locale] ?? $o['label']['fr'] ?? '',
                    'price_delta' => (float) ($o['price_delta'] ?? 0),
                ]),
            ])),
        ];
    }
}
