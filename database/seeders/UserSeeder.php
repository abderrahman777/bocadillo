<?php

namespace Database\Seeders;

use App\Models\User;
use Illuminate\Database\Seeder;

class UserSeeder extends Seeder
{
    public function run(): void
    {
        User::updateOrCreate(
            ['email' => 'admin@maisonbocadillo.ma'],
            [
                'name' => 'Admin Maison Bocadillo',
                'password' => 'Admin@2026!',
                'role' => 'admin',
                'locale' => 'fr',
                'phone' => '+212722280837',
                'email_verified_at' => now(),
            ]
        );

        User::updateOrCreate(
            ['email' => 'staff@maisonbocadillo.ma'],
            [
                'name' => 'Staff Maison Bocadillo',
                'password' => 'Staff@2026!',
                'role' => 'staff',
                'locale' => 'fr',
                'phone' => '+212722280837',
                'email_verified_at' => now(),
            ]
        );
    }
}
