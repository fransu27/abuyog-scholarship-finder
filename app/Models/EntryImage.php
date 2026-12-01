<?php
namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

class EntryImage extends Model
{
    protected $fillable = ['path', 'mime', 'data'];

    // Wasmer's after_deploy step is skipped, so create the table on first upload if migrate was not run.
    public static function ensureTable(): void
    {
        if (!Schema::hasTable('entry_images')) {
            Schema::create('entry_images', function (Blueprint $table) {
                $table->id();
                $table->string('path')->unique();
                $table->string('mime', 100);
                $table->longText('data');
                $table->timestamps();
            });
        }
    }
}
