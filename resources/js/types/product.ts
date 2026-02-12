export type Product = {
    id: number;
    thumbnail: string;
    kategori: string;
    nama_produk: string;
    harga: string | number;
    created_at: string;
    updated_at: string;
};

export type ProductPayload = {
    thumbnail_url?: string;
    thumbnail_file?: File | null;
    kategori: string;
    nama_produk: string;
    harga: string;
};
