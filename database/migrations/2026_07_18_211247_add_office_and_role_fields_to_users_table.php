<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::table('users', function (Blueprint $table) {
            $table->foreignId('office_id')->nullable()->after('id')->constrained()->nullOnDelete();
            $table->string('role')->nullable()->after('email');
            $table->string('position_title')->nullable()->after('role');
            $table->string('contact_number', 30)->nullable()->after('position_title');
            $table->boolean('is_active')->default(true)->after('contact_number')->index();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('users', function (Blueprint $table) {
            $table->dropConstrainedForeignId('office_id');
            $table->dropColumn(['role', 'position_title', 'contact_number', 'is_active']);
        });
    }
};
