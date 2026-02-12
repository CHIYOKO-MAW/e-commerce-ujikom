<?php

use App\Models\Product;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;
use Laravel\Fortify\Features;

Route::get('/', function () {
    return Inertia::render('landing', [
        'canRegister' => Features::enabled(Features::registration()),
        'featuredProducts' => Product::latest()->take(8)->get(),
    ]);
})->name('home');

Route::get('produk/{id}', function (int $id) {
    return Inertia::render('product-detail', ['id' => $id]);
})->name('product.detail');

Route::middleware('auth')->group(function (): void {
    Route::get('dashboard', function () {
        return Inertia::render('admin/dashboard');
    })->name('dashboard');

    Route::prefix('products')->group(function (): void {
        Route::get('/', function () {
            return Inertia::render('admin/products/index');
        })->name('admin.products.index');

        Route::get('/create', function () {
            return Inertia::render('admin/products/form');
        })->name('admin.products.create');

        Route::get('/{id}', function (int $id) {
            return Inertia::render('admin/products/show', ['id' => $id]);
        })->name('admin.products.show');

        Route::get('/{id}/edit', function (int $id) {
            return Inertia::render('admin/products/form', ['id' => $id]);
        })->name('admin.products.edit');
    });
});

require __DIR__.'/settings.php';
