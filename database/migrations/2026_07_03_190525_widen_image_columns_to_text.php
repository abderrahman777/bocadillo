<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Support\Facades\DB;

return new class extends Migration
{
    /**
     * Widen `image` columns from VARCHAR(255) to TEXT so long remote demo
     * image URLs (e.g. Google-hosted asset links) fit without truncation.
     */
    public function up(): void
    {
        DB::statement('ALTER TABLE categories MODIFY image TEXT NULL');
        DB::statement('ALTER TABLE products MODIFY image TEXT NULL');
        DB::statement('ALTER TABLE formules MODIFY image TEXT NULL');
    }

    public function down(): void
    {
        DB::statement('ALTER TABLE categories MODIFY image VARCHAR(255) NULL');
        DB::statement('ALTER TABLE products MODIFY image VARCHAR(255) NULL');
        DB::statement('ALTER TABLE formules MODIFY image VARCHAR(255) NULL');
    }
};
