import { Link } from '@inertiajs/react';
import type { Product } from '@/types/product';

type ProductDetailProps = {
    product: Product | null;
    loading: boolean;
    error: string;
};

export default function ProductDetail({ product, loading, error }: ProductDetailProps) {
    if (loading) {
        return (
            <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                <p className="text-sm text-slate-600">Memuat detail produk...</p>
            </section>
        );
    }

    if (error) {
        return (
            <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                <p className="mb-3 text-sm text-red-600">{error}</p>
                <Link
                    href="/products"
                    className="rounded-lg bg-slate-200 px-3 py-2 text-sm font-medium text-slate-800"
                >
                    Kembali
                </Link>
            </section>
        );
    }

    if (!product) {
        return (
            <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                <p className="mb-3 text-sm text-slate-600">Produk tidak ditemukan.</p>
                <Link
                    href="/products"
                    className="rounded-lg bg-slate-200 px-3 py-2 text-sm font-medium text-slate-800"
                >
                    Kembali
                </Link>
            </section>
        );
    }

    return (
        <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <h2 className="mb-4 text-lg font-semibold text-slate-900">Detail Produk</h2>
            <div className="grid gap-4 md:grid-cols-[180px_1fr]">
                <img
                    src={product.thumbnail}
                    alt={product.nama_produk}
                    className="h-44 w-44 rounded-xl border border-slate-200 object-cover"
                />
                <div className="rounded-xl bg-slate-50 p-4">
                    <p className="mb-2 text-base font-semibold text-slate-900">{product.nama_produk}</p>
                    <p className="mb-1 text-sm text-slate-700">
                        <strong>Kategori:</strong> {product.kategori}
                    </p>
                    <p className="mb-3 text-sm text-slate-700">
                        <strong>Harga:</strong> Rp {Number(product.harga).toLocaleString('id-ID')}
                    </p>
                </div>
            </div>
            <div className="mt-4 flex gap-2">
                <Link
                    href={`/products/${product.id}/edit`}
                    className="rounded-lg bg-amber-500 px-3 py-2 text-sm font-medium text-white"
                >
                    Edit
                </Link>
                <Link
                    href="/products"
                    className="rounded-lg bg-slate-200 px-3 py-2 text-sm font-medium text-slate-800"
                >
                    Kembali
                </Link>
            </div>
        </section>
    );
}
