<?php

namespace App\Services;

use App\Contracts\PaymentGateway;
use App\Models\Order;

class CmiGateway implements PaymentGateway
{
    // TODO: Implement CMI (Centre Monétique Interbancaire) Morocco payment gateway
    public function createPaymentIntent(Order $order): array { throw new \RuntimeException('CMI not implemented'); }
    public function confirmPayment(string $paymentIntentId): bool { throw new \RuntimeException('CMI not implemented'); }
    public function refund(string $paymentIntentId, float $amount): bool { throw new \RuntimeException('CMI not implemented'); }
}
