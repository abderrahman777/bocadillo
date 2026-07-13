<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class OrderItem extends Model
{
    protected $fillable = ['order_id', 'item_type', 'item_id', 'snapshot', 'unit_price', 'qty', 'options', 'line_total'];

    protected function casts(): array
    {
        return [
            'snapshot' => 'array',
            'options' => 'array',
            'unit_price' => 'decimal:2',
            'line_total' => 'decimal:2',
        ];
    }

    public function order() { return $this->belongsTo(Order::class); }
}
