<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Product extends Model
{
    use HasFactory;

    protected $fillable = [
        'thumbnail',
        'kategori',
        'nama_produk',
        'harga',
    ];

    protected $casts = [
        'harga' => 'decimal:2',
    ];

    public function getThumbnailAttribute(?string $value): ?string
    {
        if (! is_string($value) || $value === '') {
            return $value;
        }

        if (str_starts_with($value, '/storage/')) {
            return url($value);
        }

        return $value;
    }
}
