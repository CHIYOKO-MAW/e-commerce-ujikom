# E-Commerce Admin Produk (Laravel + React Inertia)

## Menjalankan Backend Laravel
1. Install dependency PHP:
   ```bash
   composer install
   ```
2. Siapkan `.env`, lalu atur koneksi database (`DB_DATABASE`, `DB_USERNAME`, `DB_PASSWORD`, dll).
3. Generate app key:
   ```bash
   php artisan key:generate
   ```
4. Jalankan migration:
   ```bash
   php artisan migrate
   ```
5. Isi data awal (akun admin + item produk sesuai soal):
   ```bash
   php artisan db:seed
   ```
6. Buat symbolic link storage publik:
   ```bash
   php artisan storage:link
   ```
7. Jalankan server Laravel:
   ```bash
   php artisan serve
   ```

Backend API default: `http://127.0.0.1:8000/api`.

## Menjalankan Frontend React (Inertia)
Frontend React berada di dalam Laravel (`resources/js`) dan dibundle Vite.

1. Install dependency Node.js di root project:
   ```bash
   npm install
   ```
2. Jalankan Vite:
   ```bash
   npm run dev
   ```
3. Buka aplikasi:
   - Landing page toko: `http://127.0.0.1:8000/`
   - Dashboard admin: `http://127.0.0.1:8000/dashboard`
   - Manajemen produk: `http://127.0.0.1:8000/products`

## Login
- URL login: `http://127.0.0.1:8000/login`
- Akun seeder default:
  - Email: `admin@tokoelektronik.test`
  - Password: `admin12345`

## Struktur Folder
```text
.
|- app/
|  |- Http/
|  |  |- Controllers/Api/ProductController.php
|  |  |- Requests/StoreProductRequest.php
|  |  |- Requests/UpdateProductRequest.php
|  |- Models/Product.php
|- database/
|  |- migrations/2026_02_11_183000_create_products_table.php
|  |- data.sql
|  |- seeders/ProductSeeder.php
|- resources/js/
|  |- components/admin/
|  |  |- admin-layout.tsx
|  |  |- product-list.tsx
|  |  |- product-form.tsx
|  |  |- product-detail.tsx
|  |- lib/product-api.ts
|  |- pages/admin/
|  |  |- dashboard.tsx
|  |  |- products/index.tsx
|  |  |- products/form.tsx
|  |  |- products/show.tsx
|  |- pages/landing.tsx
|- routes/api.php
|- routes/web.php
|- tests/Feature/ProductApiTest.php
```

## API Endpoints
Base URL: `/api/products`

- `GET /api/products` ambil daftar produk.
- `POST /api/products` tambah produk.
- `GET /api/products/{id}` ambil detail produk.
- `PUT /api/products/{id}` atau `PATCH /api/products/{id}` update produk.
- `DELETE /api/products/{id}` hapus produk.

## Payload API
Semua endpoint create/update menerima field:
- `kategori` (string, wajib)
- `nama_produk` (string, wajib)
- `harga` (numeric >= 0, wajib)

Thumbnail mendukung 2 mode:

1. URL mode (JSON):
```json
{
  "thumbnail_url": "https://example.com/produk.jpg",
  "kategori": "Elektronik",
  "nama_produk": "Keyboard Mechanical",
  "harga": 450000
}
```

2. Upload mode (`multipart/form-data`):
- `thumbnail_file`: file image (`jpg`, `jpeg`, `png`, `webp`) max 2MB
- `kategori`
- `nama_produk`
- `harga`

Untuk update via multipart, kirim `POST` ke `/api/products/{id}` dengan `_method=PUT`.

## SQL Dump
File `database/data.sql` berisi:
- DDL tabel `products`
- Contoh data awal 3 produk
