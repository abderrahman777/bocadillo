<?php

namespace Database\Seeders;

use App\Models\Address;
use App\Models\DeliveryZone;
use App\Models\Order;
use App\Models\OrderItem;
use App\Models\OptionValue;
use App\Models\Product;
use App\Models\User;
use Illuminate\Database\Seeder;
use Illuminate\Support\Str;

class CustomerSeeder extends Seeder
{
    public function run(): void
    {
        $zones = DeliveryZone::all();
        $products = Product::where('is_available', true)->get();

        if ($zones->isEmpty() || $products->isEmpty()) {
            $this->command->warn('Run DeliveryZoneSeeder and ProductSeeder first.');
            return;
        }

        $customers = [
            ['name' => 'Youssef Benali',    'email' => 'youssef@example.com',  'phone' => '+212661234501'],
            ['name' => 'Fatima Zahra',      'email' => 'fatima@example.com',   'phone' => '+212661234502'],
            ['name' => 'Karim Idrissi',     'email' => 'karim@example.com',    'phone' => '+212661234503'],
            ['name' => 'Nadia Cherkaoui',   'email' => 'nadia@example.com',    'phone' => '+212661234504'],
            ['name' => 'Omar Tazi',         'email' => 'omar@example.com',     'phone' => '+212661234505'],
        ];

        $streets = [
            '12 Rue Ibn Battouta, Appt 3',
            '45 Avenue Hassan II',
            '7 Rue Al Massira, Résidence Nour',
            '23 Boulevard Mohammed V',
            '88 Rue des Orangers',
        ];

        $statuses = ['received', 'preparing', 'ready', 'out_for_delivery', 'delivered', 'cancelled'];
        $paymentMethods = ['cod', 'card'];

        foreach ($customers as $i => $data) {
            $user = User::updateOrCreate(
                ['email' => $data['email']],
                [
                    'name'               => $data['name'],
                    'password'           => 'Customer@2026!',
                    'role'               => 'customer',
                    'locale'             => 'fr',
                    'phone'              => $data['phone'],
                    'email_verified_at'  => now(),
                ]
            );

            $zone = $zones->random();

            $address = Address::firstOrCreate(
                ['user_id' => $user->id, 'phone' => $data['phone']],
                [
                    'zone_id'    => $zone->id,
                    'label'      => 'Domicile',
                    'city'       => $zone->city_match,
                    'street'     => $streets[$i],
                    'notes'      => null,
                    'is_default' => true,
                ]
            );

            // Create 2 orders per customer
            for ($o = 0; $o < 2; $o++) {
                $pickedProducts = $products->random(rand(1, 3));
                $subtotal = 0;
                $items = [];

                foreach ($pickedProducts as $product) {
                    $qty       = rand(1, 2);
                    $unitPrice = (float) $product->price;

                    // Pick one value per option group (mimics real customer choices)
                    $chosenOptions = [];
                    $optionsDelta  = 0;
                    $product->load('options.values');

                    foreach ($product->options as $option) {
                        if ($option->values->isEmpty()) continue;

                        if ($option->type === 'multi') {
                            // randomly add or skip optional extras
                            $picked = $option->values->filter(fn () => (bool) rand(0, 1));
                        } else {
                            $picked = collect([$option->values->random()]);
                        }

                        foreach ($picked as $value) {
                            $optionsDelta += (float) $value->price_delta;
                            $chosenOptions[] = [
                                'option'     => $option->getTranslation('name', 'fr'),
                                'value'      => $value->getTranslation('label', 'fr'),
                                'price_delta'=> (float) $value->price_delta,
                            ];
                        }
                    }

                    $unitPrice += $optionsDelta;
                    $lineTotal  = $unitPrice * $qty;
                    $subtotal  += $lineTotal;

                    $items[] = [
                        'item_type'  => 'product',
                        'item_id'    => $product->id,
                        'snapshot'   => json_encode(['name' => $product->getTranslation('name', 'fr'), 'price' => (float) $product->price]),
                        'unit_price' => $unitPrice,
                        'qty'        => $qty,
                        'options'    => $chosenOptions ? json_encode($chosenOptions) : null,
                        'line_total' => $lineTotal,
                    ];
                }

                $deliveryFee = (float) $zone->delivery_fee;
                $total       = $subtotal + $deliveryFee;
                $method      = $paymentMethods[array_rand($paymentMethods)];
                $status      = $statuses[array_rand($statuses)];

                $order = Order::create([
                    'code'             => strtoupper(Str::random(8)),
                    'user_id'          => $user->id,
                    'fulfillment_type' => 'delivery',
                    'zone_id'          => $zone->id,
                    'address_snapshot' => [
                        'label'  => $address->label,
                        'city'   => $address->city,
                        'street' => $address->street,
                        'phone'  => $address->phone,
                    ],
                    'subtotal'         => $subtotal,
                    'delivery_fee'     => $deliveryFee,
                    'discount'         => 0,
                    'total'            => $total,
                    'payment_method'   => $method,
                    'payment_status'   => $method === 'card' && $status === 'delivered' ? 'paid' : 'pending',
                    'status'           => $status,
                    'locale'           => 'fr',
                    'notes'            => $o === 0 ? 'Sans oignons svp' : null,
                ]);

                foreach ($items as $item) {
                    OrderItem::create(array_merge(['order_id' => $order->id], $item));
                }
            }
        }

        $this->command->info('✅ 5 customers with addresses and orders created.');
    }
}
