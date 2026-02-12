<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Requests\StoreProductRequest;
use App\Http\Requests\UpdateProductRequest;
use App\Models\Product;
use Illuminate\Http\JsonResponse;
use Illuminate\Support\Facades\Storage;

class ProductController extends Controller
{
    public function index(): JsonResponse
    {
        $products = Product::latest()->get();

        return response()->json([
            'message' => 'Daftar produk berhasil diambil.',
            'data' => $products,
        ]);
    }

    public function store(StoreProductRequest $request): JsonResponse
    {
        $validated = $request->validated();

        $thumbnail = $this->resolveThumbnailUrl(
            thumbnailUrl: $validated['thumbnail_url'] ?? null,
            uploadedFile: $request->file('thumbnail_file'),
        );

        $product = Product::create([
            'thumbnail' => $thumbnail,
            'kategori' => $validated['kategori'],
            'nama_produk' => $validated['nama_produk'],
            'harga' => $validated['harga'],
        ]);

        return response()->json([
            'message' => 'Produk berhasil ditambahkan.',
            'data' => $product,
        ], 201);
    }

    public function show(Product $product): JsonResponse
    {
        return response()->json([
            'message' => 'Detail produk berhasil diambil.',
            'data' => $product,
        ]);
    }

    public function update(UpdateProductRequest $request, Product $product): JsonResponse
    {
        $validated = $request->validated();

        $thumbnail = $this->resolveThumbnailUrl(
            thumbnailUrl: $validated['thumbnail_url'] ?? null,
            uploadedFile: $request->file('thumbnail_file'),
        );

        if ($thumbnail !== $product->thumbnail) {
            $this->deleteLocalThumbnail($product->thumbnail);
        }

        $product->update([
            'thumbnail' => $thumbnail,
            'kategori' => $validated['kategori'],
            'nama_produk' => $validated['nama_produk'],
            'harga' => $validated['harga'],
        ]);

        return response()->json([
            'message' => 'Produk berhasil diperbarui.',
            'data' => $product->fresh(),
        ]);
    }

    public function destroy(Product $product): JsonResponse
    {
        $this->deleteLocalThumbnail($product->thumbnail);
        $product->delete();

        return response()->json([
            'message' => 'Produk berhasil dihapus.',
        ]);
    }

    private function resolveThumbnailUrl(?string $thumbnailUrl, mixed $uploadedFile): string
    {
        if ($uploadedFile !== null) {
            $storedPath = $uploadedFile->store('products', 'public');

            return url(Storage::url($storedPath));
        }

        return (string) $thumbnailUrl;
    }

    private function deleteLocalThumbnail(?string $thumbnail): void
    {
        if ($thumbnail === null || $thumbnail === '') {
            return;
        }

        $storagePath = $this->extractStoragePath($thumbnail);

        if ($storagePath !== null) {
            Storage::disk('public')->delete($storagePath);
        }
    }

    private function extractStoragePath(string $thumbnail): ?string
    {
        $parsedPath = parse_url($thumbnail, PHP_URL_PATH);

        if (! is_string($parsedPath) || ! str_starts_with($parsedPath, '/storage/')) {
            return null;
        }

        return ltrim(substr($parsedPath, strlen('/storage/')), '/');
    }
}
