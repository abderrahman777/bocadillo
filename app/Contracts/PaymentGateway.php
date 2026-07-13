<?php

namespace App\Contracts;

use App\Models\Order;

interface PaymentGateway
{
    public function createPaymentIntent(Order $order): array;
    public function confirmPayment(string $paymentIntentId): bool;
    public function refund(string $paymentIntentId, float $amount): bool;
}
