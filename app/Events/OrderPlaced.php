<?php

namespace App\Events;

use App\Models\Order;
use Illuminate\Broadcasting\InteractsWithSockets;
use Illuminate\Broadcasting\PrivateChannel;
use Illuminate\Contracts\Broadcasting\ShouldBroadcast;
use Illuminate\Foundation\Events\Dispatchable;
use Illuminate\Queue\SerializesModels;

class OrderPlaced implements ShouldBroadcast
{
    use Dispatchable, InteractsWithSockets, SerializesModels;

    public function __construct(public Order $order)
    {
    }

    public function broadcastOn(): array
    {
        return [new PrivateChannel('admin.orders')];
    }

    public function broadcastAs(): string
    {
        return 'order.placed';
    }

    public function broadcastWith(): array
    {
        $this->order->loadMissing('items');

        return [
            'id' => $this->order->id,
            'code' => $this->order->code,
            'contact_name' => $this->order->contact_name,
            'total' => (float) $this->order->total,
            'fulfillment_type' => $this->order->fulfillment_type,
            'payment_method' => $this->order->payment_method,
            'status' => $this->order->status,
            'items_count' => $this->order->items->sum('qty'),
            'created_at' => $this->order->created_at?->toIso8601String(),
        ];
    }
}
