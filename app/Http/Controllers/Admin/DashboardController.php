<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Order;
use App\Models\OrderItem;
use App\Models\Product;
use Illuminate\Support\Facades\DB;
use Inertia\Inertia;
use Inertia\Response;

class DashboardController extends Controller
{
    public function index(): Response
    {
        $today = now()->startOfDay();

        $todayOrders = Order::where('created_at', '>=', $today);

        $ordersByStatus = Order::select('status', DB::raw('count(*) as total'))
            ->groupBy('status')
            ->pluck('total', 'status');

        $last7Days = Order::where('created_at', '>=', now()->subDays(6)->startOfDay())
            ->selectRaw('DATE(created_at) as day, count(*) as orders, sum(total) as revenue')
            ->groupBy('day')
            ->orderBy('day')
            ->get();

        $topProducts = OrderItem::select('item_type', 'item_id', DB::raw('sum(qty) as total_qty'))
            ->groupBy('item_type', 'item_id')
            ->orderByDesc('total_qty')
            ->limit(5)
            ->get()
            ->map(function ($row) {
                $model = $row->item_type === 'formule'
                    ? \App\Models\Formule::find($row->item_id)
                    : Product::find($row->item_id);

                return [
                    'name' => $model?->getTranslation('name', app()->getLocale()) ?? '—',
                    'qty' => (int) $row->total_qty,
                ];
            });

        $latestOrders = Order::orderByDesc('created_at')->limit(8)->get();

        return Inertia::render('Admin/Dashboard', [
            'kpis' => [
                'orders_today' => (clone $todayOrders)->count(),
                'revenue_today' => (float) (clone $todayOrders)->where('payment_status', '!=', 'failed')->sum('total'),
                'avg_order_value' => round((float) Order::avg('total'), 2),
                'orders_by_status' => $ordersByStatus,
            ],
            'chart' => $last7Days,
            'topProducts' => $topProducts,
            'latestOrders' => $latestOrders->map(fn (Order $o) => [
                'id' => $o->id,
                'code' => $o->code,
                'contact_name' => $o->contact_name,
                'total' => (float) $o->total,
                'status' => $o->status,
                'payment_method' => $o->payment_method,
                'created_at' => $o->created_at?->toIso8601String(),
            ]),
        ]);
    }
}
