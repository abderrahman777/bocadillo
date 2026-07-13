<?php

namespace App\Http\Resources;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class ProductResource extends JsonResource
{
    public function toArray(Request $request): array
    {
        $locale = app()->getLocale();

        return [
            'id' => $this->id,
            'type' => 'product',
            'slug' => $this->slug,
            'name' => $this->getTranslation('name', $locale),
            'description' => $this->getTranslation('description', $locale),
            'ingredients' => $this->getTranslation('ingredients', $locale),
            'price' => (float) $this->price,
            'image_url' => $this->image_url,
            'is_available' => $this->is_available,
            'is_featured' => $this->is_featured,
            'category' => $this->whenLoaded('category', fn () => [
                'id' => $this->category->id,
                'slug' => $this->category->slug,
                'name' => $this->category->getTranslation('name', $locale),
            ]),
            'options' => $this->whenLoaded('options', fn () => $this->options->map(fn ($option) => [
                'id' => $option->id,
                'name' => $option->getTranslation('name', $locale),
                'type' => $option->type,
                'is_required' => $option->is_required,
                'values' => $option->values->map(fn ($value) => [
                    'id' => $value->id,
                    'label' => $value->getTranslation('label', $locale),
                    'price_delta' => (float) $value->price_delta,
                ]),
            ])),
        ];
    }
}
