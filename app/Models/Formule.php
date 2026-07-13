<?php

namespace App\Models;

use App\Models\Concerns\HasImageUrl;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Spatie\Translatable\HasTranslations;

class Formule extends Model
{
    use HasFactory, HasTranslations, HasImageUrl;

    public array $translatable = ['name', 'description', 'ingredients'];

    protected $fillable = [
        'name', 'slug', 'description', 'ingredients', 'price', 'image',
        'is_available', 'is_featured', 'sort_order',
    ];

    protected function casts(): array
    {
        return [
            'price' => 'decimal:2',
            'is_available' => 'boolean',
            'is_featured' => 'boolean',
        ];
    }

    public function products() { return $this->belongsToMany(Product::class); }
}
