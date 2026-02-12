<?php

namespace Database\Seeders;

use App\Models\Product;
use Illuminate\Database\Seeder;

class ProductSeeder extends Seeder
{
    /**
     * Seed the application's database.
     */
    public function run(): void
    {
        $products = [
            [
                'thumbnail' => 'https://images.unsplash.com/photo-1632661674596-df8be070a5c5?auto=format&fit=crop&w=600&q=80',
                'kategori' => 'Iphone',
                'nama_produk' => 'Iphone 13 Pro',
                'harga' => 12000000,
            ],
            [
                'thumbnail' => 'https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?auto=format&fit=crop&w=600&q=80',
                'kategori' => 'Samsung',
                'nama_produk' => 'Samsung X flip',
                'harga' => 20000000,
            ],
            [
                'thumbnail' => 'https://images.unsplash.com/photo-1598327105666-5b89351aff97?auto=format&fit=crop&w=600&q=80',
                'kategori' => 'Xiaomi',
                'nama_produk' => 'Xiaomi Redmi Note 11 Pro',
                'harga' => 3200000,
            ],
        ];

        foreach ($products as $product) {
            Product::query()->updateOrCreate(
                ['nama_produk' => $product['nama_produk']],
                $product,
            );
        }
    }
}
