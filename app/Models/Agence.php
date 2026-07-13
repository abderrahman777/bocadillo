<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Spatie\Translatable\HasTranslations;

class Agence extends Model
{
    use HasFactory, HasTranslations;

    public array $translatable = ['name', 'address'];

    protected $fillable = ['name', 'address', 'lat', 'lng', 'phone', 'is_active'];

    protected function casts(): array
    {
        return [
            'lat' => 'float',
            'lng' => 'float',
            'is_active' => 'boolean',
        ];
    }
}
