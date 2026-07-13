<?php

namespace Database\Seeders;

use App\Models\Formule;
use App\Models\Product;
use Illuminate\Database\Seeder;

class FormuleSeeder extends Seeder
{
    public function run(): void
    {
        $frites = Product::where('slug', 'frites-maison')->firstOrFail();
        $coca = Product::where('slug', 'coca-cola')->firstOrFail();

        $formules = [
            [
                'slug' => 'formule-classique',
                'price' => 45,
                'sort_order' => 1,
                'bocadillo_slug' => 'bocadillo-classique',
                'name' => ['fr' => 'Formule Classique', 'ar' => 'عرض كلاسيك', 'en' => 'Classic Combo'],
                'name_bocadillo' => ['fr' => 'Bocadillo Classique', 'ar' => 'بوكاديو كلاسيك', 'en' => 'Classic Bocadillo'],
            ],
            [
                'slug' => 'formule-poulet',
                'price' => 49,
                'sort_order' => 2,
                'bocadillo_slug' => 'bocadillo-poulet-grille',
                'name' => ['fr' => 'Formule Poulet', 'ar' => 'عرض الدجاج', 'en' => 'Chicken Combo'],
                'name_bocadillo' => ['fr' => 'Bocadillo Poulet Grillé', 'ar' => 'بوكاديو الدجاج المشوي', 'en' => 'Grilled Chicken Bocadillo'],
            ],
            [
                'slug' => 'formule-viande',
                'price' => 52,
                'sort_order' => 3,
                'bocadillo_slug' => 'bocadillo-mixte-viande',
                'name' => ['fr' => 'Formule Viande', 'ar' => 'عرض اللحم', 'en' => 'Meat Combo'],
                'name_bocadillo' => ['fr' => 'Bocadillo Mixte Viande', 'ar' => 'بوكاديو اللحم المشكل', 'en' => 'Mixed Meat Bocadillo'],
            ],
            [
                'slug' => 'formule-kefta',
                'price' => 49,
                'sort_order' => 4,
                'bocadillo_slug' => 'bocadillo-kefta',
                'name' => ['fr' => 'Formule Kefta', 'ar' => 'عرض الكفتة', 'en' => 'Kefta Combo'],
                'name_bocadillo' => ['fr' => 'Bocadillo Kefta', 'ar' => 'بوكاديو الكفتة', 'en' => 'Kefta Bocadillo'],
            ],
        ];

        foreach ($formules as $f) {
            $bocadillo = Product::where('slug', $f['bocadillo_slug'])->firstOrFail();

            $formule = Formule::firstOrNew(['slug' => $f['slug']]);
            $formule->price = $f['price'];
            $formule->image = $bocadillo->image;
            $formule->is_available = true;
            $formule->is_featured = false;
            $formule->sort_order = $f['sort_order'];

            $formule->setTranslations('name', $f['name']);
            $formule->setTranslations('description', [
                'fr' => $f['name_bocadillo']['fr'].' accompagné de frites maison et d\'un Coca-Cola.',
                'ar' => $f['name_bocadillo']['ar'].' مع بطاطس منزلية وكوكا كولا.',
                'en' => $f['name_bocadillo']['en'].' served with homemade fries and a Coca-Cola.',
            ]);
            $formule->setTranslations('ingredients', [
                'fr' => $f['name_bocadillo']['fr'].', frites maison, Coca-Cola',
                'ar' => $f['name_bocadillo']['ar'].'، بطاطس منزلية، كوكا كولا',
                'en' => $f['name_bocadillo']['en'].', homemade fries, Coca-Cola',
            ]);
            $formule->save();

            $formule->products()->sync([$bocadillo->id, $frites->id, $coca->id]);
        }
    }
}
