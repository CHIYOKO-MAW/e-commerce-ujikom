<?php

namespace Tests\Feature;

use App\Models\Product;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\Storage;
use Tests\TestCase;

class ProductApiTest extends TestCase
{
    use RefreshDatabase;

    public function test_can_create_product_with_thumbnail_url(): void
    {
        $payload = [
            'thumbnail_url' => 'https://example.com/keyboard.jpg',
            'kategori' => 'Elektronik',
            'nama_produk' => 'Keyboard Mechanical',
            'harga' => 450000,
        ];

        $response = $this->postJson('/api/products', $payload);

        $response->assertCreated()
            ->assertJsonPath('message', 'Produk berhasil ditambahkan.')
            ->assertJsonPath('data.thumbnail', $payload['thumbnail_url']);

        $this->assertDatabaseHas('products', [
            'nama_produk' => 'Keyboard Mechanical',
            'thumbnail' => 'https://example.com/keyboard.jpg',
        ]);
    }

    public function test_can_create_product_with_thumbnail_file(): void
    {
        Storage::fake('public');

        $response = $this->postJson('/api/products', [
            'thumbnail_file' => UploadedFile::fake()->image('mouse.jpg'),
            'kategori' => 'Aksesoris',
            'nama_produk' => 'Gaming Mouse',
            'harga' => 350000,
        ]);

        $response->assertCreated()
            ->assertJsonPath('message', 'Produk berhasil ditambahkan.');

        $storedPath = $this->extractStoragePathFromUrl($response->json('data.thumbnail'));
        $this->assertNotNull($storedPath);
        Storage::disk('public')->assertExists($storedPath);
    }

    public function test_validation_fails_when_thumbnail_url_and_file_are_missing(): void
    {
        $response = $this->postJson('/api/products', [
            'kategori' => 'Elektronik',
            'nama_produk' => 'Produk Tanpa Gambar',
            'harga' => 10000,
        ]);

        $response->assertStatus(422)
            ->assertJsonValidationErrors(['thumbnail_url', 'thumbnail_file']);
    }

    public function test_update_from_url_to_file_deletes_old_local_file(): void
    {
        Storage::fake('public');

        $oldPath = 'products/old-thumbnail.jpg';
        Storage::disk('public')->put($oldPath, 'old-image-content');

        $product = Product::create([
            'thumbnail' => url(Storage::url($oldPath)),
            'kategori' => 'Elektronik',
            'nama_produk' => 'Produk Lama',
            'harga' => 100000,
        ]);

        $response = $this->putJson("/api/products/{$product->id}", [
            'thumbnail_file' => UploadedFile::fake()->image('new-thumbnail.jpg'),
            'kategori' => 'Elektronik',
            'nama_produk' => 'Produk Baru',
            'harga' => 150000,
        ]);

        $response->assertOk()
            ->assertJsonPath('message', 'Produk berhasil diperbarui.');

        Storage::disk('public')->assertMissing($oldPath);

        $newPath = $this->extractStoragePathFromUrl($response->json('data.thumbnail'));
        $this->assertNotNull($newPath);
        Storage::disk('public')->assertExists($newPath);
    }

    public function test_delete_product_removes_record_and_local_thumbnail_file(): void
    {
        Storage::fake('public');

        $thumbnailPath = 'products/to-delete.jpg';
        Storage::disk('public')->put($thumbnailPath, 'file-content');

        $product = Product::create([
            'thumbnail' => url(Storage::url($thumbnailPath)),
            'kategori' => 'Elektronik',
            'nama_produk' => 'Produk Hapus',
            'harga' => 100000,
        ]);

        $response = $this->deleteJson("/api/products/{$product->id}");

        $response->assertOk()
            ->assertJsonPath('message', 'Produk berhasil dihapus.');

        $this->assertDatabaseMissing('products', ['id' => $product->id]);
        Storage::disk('public')->assertMissing($thumbnailPath);
    }

    public function test_index_and_show_return_consistent_json_structure(): void
    {
        $product = Product::create([
            'thumbnail' => 'https://example.com/product.jpg',
            'kategori' => 'Elektronik',
            'nama_produk' => 'Smartphone X',
            'harga' => 12000000,
        ]);

        $this->getJson('/api/products')
            ->assertOk()
            ->assertJsonStructure([
                'message',
                'data' => [
                    [
                        'id',
                        'thumbnail',
                        'kategori',
                        'nama_produk',
                        'harga',
                        'created_at',
                        'updated_at',
                    ],
                ],
            ]);

        $this->getJson("/api/products/{$product->id}")
            ->assertOk()
            ->assertJsonStructure([
                'message',
                'data' => [
                    'id',
                    'thumbnail',
                    'kategori',
                    'nama_produk',
                    'harga',
                    'created_at',
                    'updated_at',
                ],
            ]);
    }

    private function extractStoragePathFromUrl(?string $url): ?string
    {
        if (! is_string($url) || $url === '') {
            return null;
        }

        $path = parse_url($url, PHP_URL_PATH);

        if (! is_string($path) || ! str_starts_with($path, '/storage/')) {
            return null;
        }

        return ltrim(substr($path, strlen('/storage/')), '/');
    }
}
