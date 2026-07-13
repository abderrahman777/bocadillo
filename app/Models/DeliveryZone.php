<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class DeliveryZone extends Model
{
    protected $fillable = ['name', 'city_match', 'delivery_fee', 'min_order', 'is_active'];

    protected function casts(): array
    {
        return [
            'delivery_fee' => 'float',
            'min_order' => 'float',
            'is_active' => 'boolean',
        ];
    }
}
