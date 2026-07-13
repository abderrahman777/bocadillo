<?php

namespace Database\Seeders;

use App\Models\Setting;
use Illuminate\Database\Seeder;

class SettingSeeder extends Seeder
{
    public function run(): void
    {
        Setting::set('whatsapp_number', '+212722280837');
        Setting::set('currency', 'DH');
        Setting::set('opening_hours', '10:00 - 23:00');
        Setting::set('tax_percent', '0');
        Setting::set('active_languages', 'fr,ar,en');
        Setting::set('min_order_global', '0');
    }
}
