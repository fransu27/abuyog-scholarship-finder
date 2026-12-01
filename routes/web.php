<?php
use App\Http\Controllers\AuthController;use App\Http\Controllers\EntryController;use App\Http\Controllers\AdminController;use Illuminate\Support\Facades\Route;
Route::get('/',[EntryController::class,'home'])->name('home');
Route::get('/browse',[EntryController::class,'browse'])->name('browse');
Route::get('/entries/{slug}',[EntryController::class,'show'])->name('entries.show');
Route::get('/go/{slug}',[EntryController::class,'go'])->name('entries.go');
Route::get('/tes',[EntryController::class,'tes'])->name('tes');Route::get('/deadlines',[EntryController::class,'deadlines'])->name('deadlines');Route::get('/about',[EntryController::class,'about'])->name('about');Route::get('/privacy',[EntryController::class,'privacy'])->name('privacy');Route::get('/disclaimer',[EntryController::class,'privacy'])->name('disclaimer');
Route::get('/suggest',[EntryController::class,'suggest'])->name('suggest');Route::post('/suggest',[EntryController::class,'storeSuggestion'])->middleware('throttle:5,1')->name('suggest.store');Route::post('/entries/{entry}/report',[EntryController::class,'report'])->middleware('throttle:5,1')->name('entries.report');
Route::get('/admin/login',fn()=>inertia('Login'))->middleware('guest')->name('login');Route::post('/admin/login',[AuthController::class,'login'])->middleware('guest','throttle:10,1');Route::post('/logout',[AuthController::class,'logout'])->middleware('auth')->name('logout');
Route::middleware(['auth','admin'])->prefix('admin')->name('admin.')->group(function(){
 Route::get('/',[AdminController::class,'dashboard'])->name('dashboard');Route::get('/entries',[AdminController::class,'entries'])->name('entries.index');Route::get('/entries/create',[AdminController::class,'create'])->name('entries.create');Route::post('/entries',[AdminController::class,'store'])->name('entries.store');Route::get('/entries/{entry}/edit',[AdminController::class,'edit'])->name('entries.edit');Route::put('/entries/{entry}',[AdminController::class,'update'])->name('entries.update');Route::post('/entries/{entry}/verify',[AdminController::class,'verify'])->name('entries.verify');Route::post('/entries/{entry}/publish',[AdminController::class,'publish'])->name('entries.publish');Route::post('/entries/{entry}/unpublish',[AdminController::class,'unpublish'])->name('entries.unpublish');Route::post('/entries/{entry}/archive',[AdminController::class,'archive'])->name('entries.archive');Route::post('/entries/{entry}/restore',[AdminController::class,'restore'])->name('entries.restore');
 Route::get('/suggestions',[AdminController::class,'suggestions'])->name('suggestions');Route::post('/suggestions/{id}',[AdminController::class,'suggestion'])->name('suggestions.action');Route::get('/reports',[AdminController::class,'reports'])->name('reports');Route::post('/reports/{id}/resolve',[AdminController::class,'resolveReport'])->name('reports.resolve');Route::get('/settings',[AdminController::class,'settings'])->name('settings');Route::put('/settings',[AdminController::class,'saveSettings'])->name('settings.save');Route::get('/lookups',[AdminController::class,'lookups'])->name('lookups');Route::put('/lookups',[AdminController::class,'saveLookups'])->name('lookups.save');
});

// Serve uploaded source images. Hosts such as Wasmer have an ephemeral filesystem and do not
// run `php artisan storage:link`, so images are stored in the `entry_images` table; the disk
// is only a fallback for older files. Read-only, entries/ only.
Route::get('/storage/{path}', function (string $path) {
    abort_unless(str_starts_with($path, 'entries/') && !str_contains($path, '..'), 404);
    $headers = ['Cache-Control' => 'public, max-age=86400'];
    try { $image = \App\Models\EntryImage::where('path', $path)->first(); } catch (\Throwable $e) { $image = null; }
    if ($image) {
        return response(base64_decode($image->data), 200, $headers + ['Content-Type' => $image->mime]);
    }
    $disk = \Illuminate\Support\Facades\Storage::disk('public');
    abort_unless($disk->exists($path), 404);
    return $disk->response($path, null, $headers);
})->where('path', '.*')->name('storage.public');

// Extensionless image URL (/source-image/{key}) - works even where the web server answers
// 404 on its own for URLs that look like missing static files (PHP built-in server on Wasmer).
Route::get('/source-image/{key}', function (string $key) {
    $headers = ['Cache-Control' => 'public, max-age=86400'];
    try { $image = \App\Models\EntryImage::where('path', 'like', 'entries/sources/'.$key.'.%')->first(); } catch (\Throwable $e) { $image = null; }
    if ($image) {
        return response(base64_decode($image->data), 200, $headers + ['Content-Type' => $image->mime]);
    }
    $disk = \Illuminate\Support\Facades\Storage::disk('public');
    foreach (['jpg', 'jpeg', 'png', 'webp'] as $ext) {
        if ($disk->exists("entries/sources/{$key}.{$ext}")) {
            return $disk->response("entries/sources/{$key}.{$ext}", null, $headers);
        }
    }
    abort(404);
})->where('key', '[A-Za-z0-9_-]+')->name('source-image');
