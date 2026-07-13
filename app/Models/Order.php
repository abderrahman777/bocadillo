<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Factories\HasFactory;

class Order extends Model
{
    use HasFactory;

    protected $fillable = [
        'code', 'user_id', 'guest_name', 'guest_phone', 'guest_email',
        'fulfillment_type', 'agence_id', 'zone_id', 'address_snapshot',
        'subtotal', 'delivery_fee', 'discount', 'total', 'discount_code',
        'payment_method', 'payment_status', 'status', 'stripe_payment_intent',
        'locale', 'notes',
    ];

    protected function casts(): array
    {
        return [
            'address_snapshot' => 'array',
            'subtotal' => 'decimal:2',
            'delivery_fee' => 'decimal:2',
            'discount' => 'decimal:2',
            'total' => 'decimal:2',
        ];
    }

    public function user() { return $this->belongsTo(User::class); }
    public function agence() { return $this->belongsTo(Agence::class); }
    public function zone() { return $this->belongsTo(DeliveryZone::class, 'zone_id'); }
    public function items() { return $this->hasMany(OrderItem::class); }

    public function getContactNameAttribute(): string
    {
        return $this->user?->name ?? $this->guest_name ?? '';
    }

    public function getContactPhoneAttribute(): string
    {
        return $this->user?->phone ?? $this->guest_phone ?? '';
    }
}
