<?php

namespace App\Http\Resources;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class AgenceResource extends JsonResource
{
    public function toArray(Request $request): array
    {
        $locale = app()->getLocale();

        return [
            'id' => $this->id,
            'name' => $this->getTranslation('name', $locale),
            'address' => $this->getTranslation('address', $locale),
            'lat' => (float) $this->lat,
            'lng' => (float) $this->lng,
            'phone' => $this->phone,
            'is_active' => $this->is_active,
        ];
    }
}
