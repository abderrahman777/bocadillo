<?php

namespace Database\Seeders;

use App\Models\Agence;
use Illuminate\Database\Seeder;

class AgenceSeeder extends Seeder
{
    public function run(): void
    {
        $agences = [
            [
                'lat' => 34.0409, 'lng' => -6.7660, 'phone' => '+212722280837',
                'name' => ['fr' => 'Sala Al Jadida', 'ar' => 'سلا الجديدة', 'en' => 'Sala Al Jadida'],
                'address' => [
                    'fr' => 'Rue principale, près du marché — Salé, Maroc',
                    'ar' => 'الشارع الرئيسي، بالقرب من السوق — سلا، المغرب',
                    'en' => 'Main street, near the market — Salé, Morocco',
                ],
            ],
            [
                'lat' => 33.9287, 'lng' => -6.9063, 'phone' => '+212722280837',
                'name' => ['fr' => 'Témara', 'ar' => 'تمارة', 'en' => 'Témara'],
                'address' => [
                    'fr' => 'Avenue principale — Témara, Maroc',
                    'ar' => 'الشارع الرئيسي — تمارة، المغرب',
                    'en' => 'Main avenue — Témara, Morocco',
                ],
            ],
            [
                'lat' => 33.9564, 'lng' => -6.8686, 'phone' => '+212722280837',
                'name' => ['fr' => 'Hay Riad', 'ar' => 'حي الرياض', 'en' => 'Hay Riad'],
                'address' => [
                    'fr' => 'Avenue principale, Hay Riad — Rabat, Maroc',
                    'ar' => 'الشارع الرئيسي، حي الرياض — الرباط، المغرب',
                    'en' => 'Main avenue, Hay Riad — Rabat, Morocco',
                ],
            ],
        ];

        foreach ($agences as $a) {
            $agence = Agence::firstOrNew(['lat' => $a['lat'], 'lng' => $a['lng']]);
            $agence->phone = $a['phone'];
            $agence->is_active = true;
            $agence->setTranslations('name', $a['name']);
            $agence->setTranslations('address', $a['address']);
            $agence->save();
        }
    }
}
