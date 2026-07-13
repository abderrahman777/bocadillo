<?php

namespace Database\Seeders;

use App\Models\DeliveryZone;
use Illuminate\Database\Seeder;

class DeliveryZoneSeeder extends Seeder
{
    /**
     * Placeholder fees — replace with the real per-zone pricing once provided.
     */
    public function run(): void
    {
        $zones = [
            ['name' => 'Salé / Sala Al Jadida', 'city_match' => 'Salé', 'delivery_fee' => 10, 'min_order' => 0],
            ['name' => 'Témara', 'city_match' => 'Témara', 'delivery_fee' => 15, 'min_order' => 0],
            ['name' => 'Rabat', 'city_match' => 'Rabat', 'delivery_fee' => 20, 'min_order' => 50],
            ['name' => 'Hay Riad', 'city_match' => 'Hay Riad', 'delivery_fee' => 15, 'min_order' => 0],
        ];

        foreach ($zones as $z) {
            DeliveryZone::updateOrCreate(
                ['city_match' => $z['city_match']],
                [
                    'name' => $z['name'],
                    'delivery_fee' => $z['delivery_fee'],
                    'min_order' => $z['min_order'],
                    'is_active' => true,
                ]
            );
        }
    }
}
