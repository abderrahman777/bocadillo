<?php

namespace App\Services;

use App\Contracts\PaymentGateway;
use App\Models\Order;
use Stripe\StripeClient;

class StripeGateway implements PaymentGateway
{
    private StripeClient $stripe;

    public function __construct()
    {
        $this->stripe = new StripeClient(config('services.stripe.secret'));
    }

    public function createPaymentIntent(Order $order): array
    {
        $intent = $this->stripe->paymentIntents->create([
            'amount' => (int) round($order->total * 100),
            'currency' => 'mad',
            'metadata' => ['order_code' => $order->code],
        ]);

        return [
            'client_secret' => $intent->client_secret,
            'payment_intent_id' => $intent->id,
        ];
    }

    public function confirmPayment(string $paymentIntentId): bool
    {
        $intent = $this->stripe->paymentIntents->retrieve($paymentIntentId);
        return $intent->status === 'succeeded';
    }

    public function refund(string $paymentIntentId, float $amount): bool
    {
        $this->stripe->refunds->create([
            'payment_intent' => $paymentIntentId,
            'amount' => (int) round($amount * 100),
        ]);
        return true;
    }
}
