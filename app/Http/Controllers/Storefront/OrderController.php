<?php

namespace App\Http\Controllers\Storefront;

use App\Http\Controllers\Controller;
use App\Http\Resources\OrderResource;
use App\Models\Order;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Inertia\Inertia;
use Inertia\Response;
use Symfony\Component\HttpFoundation\Response as HttpResponse;

class OrderController extends Controller
{
    public function confirmation(Request $request, string $code): Response
    {
        $order = Order::with(['items', 'agence'])->where('code', $code)->firstOrFail();

        $isOwner = Auth::check() && $order->user_id === Auth::id();
        $isFresh = $request->session()->get('last_order_code') === $code;

        abort_unless($isOwner || $isFresh, HttpResponse::HTTP_FORBIDDEN);

        return Inertia::render('Orders/Confirmation', [
            'order' => (new OrderResource($order))->resolve(),
        ]);
    }

    public function track(Request $request): Response
    {
        $code = $request->query('code');
        $phone = $request->query('phone');

        $order = null;
        $error = null;

        if ($code && $phone) {
            $found = Order::with(['items', 'agence'])
                ->where('code', strtoupper($code))
                ->first();

            $matches = $found && (
                $found->contact_phone === $phone
                || (Auth::check() && $found->user_id === Auth::id())
            );

            if ($matches) {
                $order = (new OrderResource($found))->resolve();
            } else {
                $error = __('messages.order_not_found');
            }
        }

        return Inertia::render('Orders/Track', [
            'order' => $order,
            'error' => $error,
            'query' => ['code' => $code, 'phone' => $phone],
        ]);
    }

    public function history(): Response
    {
        $orders = Order::with('items')
            ->where('user_id', Auth::id())
            ->orderByDesc('created_at')
            ->paginate(10);

        return Inertia::render('Account/Orders', [
            'orders' => OrderResource::collection($orders)->resolve(),
            'pagination' => [
                'current_page' => $orders->currentPage(),
                'last_page' => $orders->lastPage(),
            ],
        ]);
    }
}
