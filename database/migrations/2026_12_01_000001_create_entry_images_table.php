<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

// Hosts such as Wasmer have an ephemeral filesystem: files written to
// storage/app/public vanish on redeploy/restart while the database persists.
// Uploaded source images are therefore stored in the database.
return new class extends Migration
{
    public function up(): void
    {
        if (Schema::hasTable('entry_images')) {
            return;
        }

        Schema::create('entry_images', function (Blueprint $table) {
            $table->id();
            $table->string('path')->unique();
            $table->string('mime', 100);
            $table->longText('data'); // base64-encoded image bytes
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('entry_images');
    }
};
