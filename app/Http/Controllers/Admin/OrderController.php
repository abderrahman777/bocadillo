<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Http\Resources\OrderResource;
use App\Models\Order;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class OrderController extends Controller
{
    public const STATUSES = ['received', 'preparing', 'ready', 'out_for_delivery', 'delivered', 'cancelled'];

    public function index(Request $request): Response
    {
        $query = Order::query()->orderByDesc('created_at');

        if ($request->filled('status')) {
            $query->where('status', $request->string('status'));
        }
        if ($request->filled('fulfillment_type')) {
            $query->where('fulfillment_type', $request->string('fulfillment_type'));
        }
        if ($request->filled('date')) {
            $query->whereDate('created_at', $request->date('date'));
        }

        $orders = $query->paginate(20)->withQueryString();

        return Inertia::render('Admin/Orders/Index', [
            'orders' => $orders->through(fn (Order $o) => [
                'id' => $o->id,
                'code' => $o->code,
                'contact_name' => $o->contact_name,
                'contact_phone' => $o->contact_phone,
                'fulfillment_type' => $o->fulfillment_type,
                'payment_method' => $o->payment_method,
                'payment_status' => $o->payment_status,
                'status' => $o->status,
                'total' => (float) $o->total,
                'created_at' => $o->created_at?->toIso8601String(),
            ]),
            'filters' => $request->only(['status', 'fulfillment_type', 'date']),
            'statuses' => self::STATUSES,
        ]);
    }

    public function show(Order $order): Response
    {
        $order->load(['items', 'agence', 'zone', 'user']);

        return Inertia::render('Admin/Orders/Show', [
            'order' => (new OrderResource($order))->resolve(),
            'statuses' => self::STATUSES,
        ]);
    }

    public function updateStatus(Request $request, Order $order): RedirectResponse
    {
        $data = $request->validate([
            'status' => 'required|in:'.implode(',', self::STATUSES),
        ]);

        $order->update(['status' => $data['status']]);

        return back()->with('success', 'Statut mis à jour.');
    }
}
