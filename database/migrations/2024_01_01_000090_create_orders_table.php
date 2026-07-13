<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration {
    public function up(): void
    {
        Schema::create('orders', function (Blueprint $table) {
            $table->id();
            $table->string('code', 12)->unique();
            $table->foreignId('user_id')->nullable()->constrained()->nullOnDelete();
            $table->string('guest_name')->nullable();
            $table->string('guest_phone', 20)->nullable();
            $table->string('guest_email')->nullable();
            $table->enum('fulfillment_type', ['delivery', 'pickup'])->default('delivery');
            $table->foreignId('agence_id')->nullable()->constrained()->nullOnDelete();
            $table->foreignId('zone_id')->nullable()->constrained('delivery_zones')->nullOnDelete();
            $table->json('address_snapshot')->nullable();
            $table->decimal('subtotal', 10, 2)->default(0);
            $table->decimal('delivery_fee', 8, 2)->default(0);
            $table->decimal('discount', 8, 2)->default(0);
            $table->decimal('total', 10, 2)->default(0);
            $table->string('discount_code')->nullable();
            $table->enum('payment_method', ['cod', 'card'])->default('cod');
            $table->enum('payment_status', ['pending', 'paid', 'failed', 'refunded'])->default('pending');
            $table->enum('status', ['received', 'preparing', 'ready', 'out_for_delivery', 'delivered', 'cancelled'])->default('received');
            $table->string('stripe_payment_intent')->nullable();
            $table->string('locale', 5)->default('fr');
            $table->text('notes')->nullable();
            $table->timestamps();
        });

        Schema::create('order_items', function (Blueprint $table) {
            $table->id();
            $table->foreignId('order_id')->constrained()->cascadeOnDelete();
            $table->string('item_type')->default('product');
            $table->unsignedBigInteger('item_id');
            $table->json('snapshot');
            $table->decimal('unit_price', 8, 2);
            $table->unsignedSmallInteger('qty')->default(1);
            $table->json('options')->nullable();
            $table->decimal('line_total', 10, 2);
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('order_items');
        Schema::dropIfExists('orders');
    }
};
