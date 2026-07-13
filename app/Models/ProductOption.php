<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Spatie\Translatable\HasTranslations;

class ProductOption extends Model
{
    use HasTranslations;

    public array $translatable = ['name'];

    protected $fillable = ['product_id', 'name', 'type', 'is_required', 'sort_order'];

    protected function casts(): array
    {
        return ['is_required' => 'boolean'];
    }

    public function values() { return $this->hasMany(OptionValue::class, 'product_option_id')->orderBy('sort_order'); }
    public function product() { return $this->belongsTo(Product::class); }
}
