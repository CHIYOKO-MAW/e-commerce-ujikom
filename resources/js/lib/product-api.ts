import type { Product, ProductPayload } from '@/types/product';

type ApiResponse<T> = {
    message: string;
    data: T;
    errors?: Record<string, string[]>;
};

const apiBaseUrl = '/api/products';

type RawProduct = Partial<Product> & {
    category?: string;
    name?: string;
    price?: string | number;
    image?: string;
};

function normalizeProduct(input: RawProduct): Product {
    return {
        id: Number(input.id ?? 0),
        thumbnail: String(input.thumbnail ?? input.image ?? ''),
        kategori: String(input.kategori ?? input.category ?? ''),
        nama_produk: String(input.nama_produk ?? input.name ?? ''),
        harga: input.harga ?? input.price ?? 0,
        created_at: String(input.created_at ?? ''),
        updated_at: String(input.updated_at ?? ''),
    };
}

async function parseApiResponse<T>(response: Response): Promise<ApiResponse<T>> {
    const json = (await response.json()) as ApiResponse<T>;

    if (!response.ok) {
        const message = json.message || 'Terjadi kesalahan pada server.';
        const error = new Error(message);
        Object.assign(error, { details: json.errors });
        throw error;
    }

    return json;
}

export async function fetchProducts(): Promise<Product[]> {
    const response = await fetch(apiBaseUrl, {
        headers: { Accept: 'application/json' },
    });
    const json = await parseApiResponse<RawProduct[]>(response);
    return (json.data ?? []).map((item) => normalizeProduct(item));
}

export async function fetchProduct(id: number): Promise<Product> {
    const response = await fetch(`${apiBaseUrl}/${id}`, {
        headers: { Accept: 'application/json' },
    });
    const json = await parseApiResponse<RawProduct>(response);
    return normalizeProduct(json.data ?? {});
}

export async function createProduct(payload: ProductPayload, uploadMode: boolean): Promise<Product> {
    if (uploadMode) {
        const body = new FormData();
        if (payload.thumbnail_file) {
            body.append('thumbnail_file', payload.thumbnail_file);
        }
        body.append('kategori', payload.kategori);
        body.append('nama_produk', payload.nama_produk);
        body.append('harga', payload.harga);

        const response = await fetch(apiBaseUrl, {
            method: 'POST',
            body,
        });

        const json = await parseApiResponse<Product>(response);
        return json.data;
    }

    const response = await fetch(apiBaseUrl, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
        },
        body: JSON.stringify({
            thumbnail_url: payload.thumbnail_url,
            kategori: payload.kategori,
            nama_produk: payload.nama_produk,
            harga: payload.harga,
        }),
    });

    const json = await parseApiResponse<Product>(response);
    return json.data;
}

export async function updateProduct(
    id: number,
    payload: ProductPayload,
    uploadMode: boolean,
): Promise<Product> {
    if (uploadMode) {
        const body = new FormData();
        body.append('_method', 'PUT');
        if (payload.thumbnail_file) {
            body.append('thumbnail_file', payload.thumbnail_file);
        }
        body.append('kategori', payload.kategori);
        body.append('nama_produk', payload.nama_produk);
        body.append('harga', payload.harga);

        const response = await fetch(`${apiBaseUrl}/${id}`, {
            method: 'POST',
            body,
        });

        const json = await parseApiResponse<Product>(response);
        return json.data;
    }

    const response = await fetch(`${apiBaseUrl}/${id}`, {
        method: 'PUT',
        headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
        },
        body: JSON.stringify({
            thumbnail_url: payload.thumbnail_url,
            kategori: payload.kategori,
            nama_produk: payload.nama_produk,
            harga: payload.harga,
        }),
    });

    const json = await parseApiResponse<Product>(response);
    return json.data;
}

export async function deleteProduct(id: number): Promise<void> {
    const response = await fetch(`${apiBaseUrl}/${id}`, {
        method: 'DELETE',
        headers: { Accept: 'application/json' },
    });
    await parseApiResponse<Record<string, never>>(response);
}
