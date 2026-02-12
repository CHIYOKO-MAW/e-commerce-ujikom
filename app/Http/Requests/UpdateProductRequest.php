<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class UpdateProductRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        return [
            'thumbnail_url' => ['required_without:thumbnail_file', 'nullable', 'url', 'max:2048'],
            'thumbnail_file' => ['required_without:thumbnail_url', 'nullable', 'image', 'mimes:jpg,jpeg,png,webp', 'max:2048'],
            'kategori' => ['required', 'string', 'max:100'],
            'nama_produk' => ['required', 'string', 'max:255'],
            'harga' => ['required', 'numeric', 'min:0'],
        ];
    }
}
