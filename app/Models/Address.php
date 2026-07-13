<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Address extends Model
{
    protected $fillable = ['user_id', 'zone_id', 'label', 'city', 'street', 'phone', 'notes', 'is_default'];

    protected function casts(): array
    {
        return ['is_default' => 'boolean'];
    }

    public function user() { return $this->belongsTo(User::class); }
    public function zone() { return $this->belongsTo(DeliveryZone::class, 'zone_id'); }
}
