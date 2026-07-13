<?php

namespace App\Http\Controllers\Storefront;

use App\Http\Controllers\Controller;
use App\Http\Resources\AgenceResource;
use App\Http\Resources\ProductResource;
use App\Models\Agence;
use App\Models\Product;
use Inertia\Inertia;
use Inertia\Response;

class HomeController extends Controller
{
    public function index(): Response
    {
        $featured = Product::where('is_featured', true)
            ->where('is_available', true)
            ->with('options.values')
            ->orderBy('sort_order')
            ->get();

        $agences = Agence::where('is_active', true)->get();

        return Inertia::render('Home', [
            'featured' => ProductResource::collection($featured)->resolve(),
            'agences' => AgenceResource::collection($agences)->resolve(),
        ]);
    }
}
