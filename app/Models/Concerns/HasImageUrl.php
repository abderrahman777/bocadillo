<?php

namespace App\Models\Concerns;

trait HasImageUrl
{
    public function getImageUrlAttribute(): string
    {
        if (! $this->image) {
            return $this->defaultImageUrl();
        }

        return str_starts_with($this->image, 'http')
            ? $this->image
            : asset('storage/' . $this->image);
    }

    protected function defaultImageUrl(): string
    {
        return 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400&q=80';
    }
}
