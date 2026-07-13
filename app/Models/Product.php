<?php

namespace App\Models;

use App\Models\Concerns\HasImageUrl;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Spatie\Translatable\HasTranslations;

class Product extends Model
{
    use HasFactory, HasTranslations, HasImageUrl;

    public array $translatable = ['name', 'description', 'ingredients', 'allergens'];

    protected $fillable = [
        'category_id', 'name', 'slug', 'description', 'ingredients', 'allergens',
        'price', 'image', 'spice_level', 'calories', 'is_available', 'is_featured', 'sort_order',
    ];

    protected function casts(): array
    {
        return [
            'price' => 'decimal:2',
            'is_available' => 'boolean',
            'is_featured' => 'boolean',
        ];
    }

    public function category() { return $this->belongsTo(Category::class); }
    public function options() { return $this->hasMany(ProductOption::class)->orderBy('sort_order'); }
    public function formules() { return $this->belongsToMany(Formule::class); }
}
