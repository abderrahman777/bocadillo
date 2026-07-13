<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Spatie\Translatable\HasTranslations;

class OptionValue extends Model
{
    use HasTranslations;

    public array $translatable = ['label'];

    protected $fillable = ['product_option_id', 'label', 'price_delta', 'sort_order'];

    protected function casts(): array
    {
        return ['price_delta' => 'decimal:2'];
    }

    public function option() { return $this->belongsTo(ProductOption::class, 'product_option_id'); }
}
