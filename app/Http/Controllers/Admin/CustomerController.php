<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\User;
use Inertia\Inertia;
use Inertia\Response;

class CustomerController extends Controller
{
    public function index(): Response
    {
        $customers = User::where('role', 'customer')
            ->withCount('orders')
            ->withSum('orders', 'total')
            ->orderByDesc('created_at')
            ->paginate(20);

        return Inertia::render('Admin/Customers/Index', [
            'customers' => $customers->through(fn (User $u) => [
                'id' => $u->id,
                'name' => $u->name,
                'email' => $u->email,
                'phone' => $u->phone,
                'orders_count' => $u->orders_count,
                'orders_sum_total' => (float) ($u->orders_sum_total ?? 0),
                'created_at' => $u->created_at?->toIso8601String(),
            ]),
        ]);
    }

    public function show(User $user): Response
    {
        $user->load(['orders' => fn ($q) => $q->orderByDesc('created_at'), 'addresses']);

        return Inertia::render('Admin/Customers/Show', [
            'customer' => [
                'id' => $user->id,
                'name' => $user->name,
                'email' => $user->email,
                'phone' => $user->phone,
                'locale' => $user->locale,
                'addresses' => $user->addresses,
                'orders' => $user->orders->map(fn ($o) => [
                    'id' => $o->id,
                    'code' => $o->code,
                    'total' => (float) $o->total,
                    'status' => $o->status,
                    'created_at' => $o->created_at?->toIso8601String(),
                ]),
            ],
        ]);
    }
}
