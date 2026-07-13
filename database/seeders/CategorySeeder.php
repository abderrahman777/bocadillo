<?php

namespace Database\Seeders;

use App\Models\Category;
use Illuminate\Database\Seeder;

class CategorySeeder extends Seeder
{
    public function run(): void
    {
        $categories = [
            ['slug' => 'bocadillos', 'sort_order' => 1, 'name' => [
                'fr' => 'Bocadillos', 'ar' => 'بوكاديو', 'en' => 'Bocadillos',
            ]],
            ['slug' => 'formules', 'sort_order' => 2, 'name' => [
                'fr' => 'Formules', 'ar' => 'العروض المركبة', 'en' => 'Combos',
            ]],
            ['slug' => 'accompagnements', 'sort_order' => 3, 'name' => [
                'fr' => 'Accompagnements', 'ar' => 'المرافقات', 'en' => 'Sides',
            ]],
            ['slug' => 'boissons', 'sort_order' => 4, 'name' => [
                'fr' => 'Boissons', 'ar' => 'المشروبات', 'en' => 'Drinks',
            ]],
            ['slug' => 'menu-enfants', 'sort_order' => 5, 'name' => [
                'fr' => 'Menu Enfants', 'ar' => 'قائمة الأطفال', 'en' => 'Kids Menu',
            ]],
            ['slug' => 'desserts', 'sort_order' => 6, 'name' => [
                'fr' => 'Desserts', 'ar' => 'الحلويات', 'en' => 'Desserts',
            ]],
        ];

        foreach ($categories as $c) {
            $category = Category::firstOrNew(['slug' => $c['slug']]);
            $category->sort_order = $c['sort_order'];
            $category->is_active = true;
            $category->setTranslations('name', $c['name']);
            $category->save();
        }
    }
}
