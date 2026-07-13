<?php

namespace App\Http\Controllers\Storefront;

use App\Contracts\PaymentGateway;
use App\Http\Controllers\Controller;
use App\Http\Resources\AgenceResource;
use App\Http\Resources\OrderResource;
use App\Models\Address;
use App\Models\Agence;
use App\Models\DeliveryZone;
use App\Models\Order;
use App\Services\CartService;
use App\Services\OrderService;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Inertia\Inertia;
use Inertia\Response;

class CheckoutController extends Controller
{
    public function __construct(
        private CartService $cart,
        private OrderService $orders,
        private PaymentGateway $paymentGateway,
    ) {
    }

    public function index(): Response|RedirectResponse
    {
        $summary = $this->cart->summary();

        if ($summary['count'] === 0) {
            return redirect()->route('cart.index')->with('error', __('messages.cart_empty'));
        }

        $zones = DeliveryZone::where('is_active', true)->get(['id', 'name', 'city_match', 'delivery_fee', 'min_order']);
        $agences = Agence::where('is_active', true)->get();

        $addresses = Auth::check()
            ? Address::where('user_id', Auth::id())->orderByDesc('is_default')->get()
            : collect();

        return Inertia::render('Checkout/Index', [
            'cart' => $summary,
            'zones' => $zones,
            'agences' => AgenceResource::collection($agences)->resolve(),
            'addresses' => $addresses,
        ]);
    }

    public function store(Request $request): Response|RedirectResponse
    {
        $data = $request->validate([
            'fulfillment_type' => 'required|in:delivery,pickup',
            'agence_id' => 'required_if:fulfillment_type,pickup|nullable|exists:agences,id',
            'address.city' => 'required_if:fulfillment_type,delivery|nullable|string|max:100',
            'address.street' => 'required_if:fulfillment_type,delivery|nullable|string|max:255',
            'address.phone' => 'required_if:fulfillment_type,delivery|nullable|string|max:20',
            'address.label' => 'nullable|string|max:100',
            'save_address' => 'nullable|boolean',
            'payment_method' => 'required|in:cod,card',
            'discount_code' => 'nullable|string|max:50',
            'notes' => 'nullable|string|max:500',
            'guest_name' => Auth::check() ? 'nullable|string' : 'required|string|max:100',
            'guest_phone' => Auth::check() ? 'nullable|string' : 'required|string|max:20',
            'guest_email' => 'nullable|email|max:150',
        ]);

        $cartSummary = $this->cart->summary();

        if ($cartSummary['count'] === 0) {
            return redirect()->route('cart.index')->with('error', __('messages.cart_empty'));
        }

        $items = collect($this->cart->raw())->values()->map(fn ($line) => [
            'type' => $line['type'],
            'id' => $line['id'],
            'qty' => $line['qty'],
            'option_value_ids' => $line['option_value_ids'],
        ])->all();

        try {
            $order = $this->orders->createOrder([
                'items' => $items,
                'fulfillment_type' => $data['fulfillment_type'],
                'agence_id' => $data['agence_id'] ?? null,
                'address' => $data['address'] ?? null,
                'payment_method' => $data['payment_method'],
                'discount_code' => $data['discount_code'] ?? null,
                'notes' => $data['notes'] ?? null,
                'guest_name' => $data['guest_name'] ?? null,
                'guest_phone' => $data['guest_phone'] ?? null,
                'guest_email' => $data['guest_email'] ?? null,
            ], Auth::id());
        } catch (\InvalidArgumentException $e) {
            return back()->withErrors(['checkout' => $e->getMessage()])->withInput();
        }

        if (Auth::check() && $data['fulfillment_type'] === 'delivery' && ($data['save_address'] ?? false)) {
            Address::create([
                'user_id' => Auth::id(),
                'label' => $data['address']['label'] ?? 'Domicile',
                'city' => $data['address']['city'],
                'street' => $data['address']['street'],
                'phone' => $data['address']['phone'],
                'is_default' => ! Address::where('user_id', Auth::id())->exists(),
            ]);
        }

        session(['last_order_code' => $order->code]);

        if ($data['payment_method'] === 'card') {
            $intent = $this->paymentGateway->createPaymentIntent($order);
            $order->update(['stripe_payment_intent' => $intent['payment_intent_id']]);
            $this->cart->clear();

            return Inertia::render('Checkout/Pay', [
                'order' => (new OrderResource($order))->resolve(),
                'clientSecret' => $intent['client_secret'],
            ]);
        }

        $this->cart->clear();

        return redirect()->route('order.confirmation', $order->code)->with('success', __('messages.order_placed'));
    }

    public function confirmCard(Request $request, Order $order): RedirectResponse
    {
        abort_unless($order->payment_method === 'card', 400);

        $confirmed = $order->stripe_payment_intent
            && $this->paymentGateway->confirmPayment($order->stripe_payment_intent);

        if ($confirmed) {
            $order->update(['payment_status' => 'paid', 'status' => 'preparing']);

            return redirect()->route('order.confirmation', $order->code)->with('success', __('messages.order_placed'));
        }

        return back()->withErrors(['payment' => 'Le paiement n\'a pas pu être confirmé.']);
    }
}
