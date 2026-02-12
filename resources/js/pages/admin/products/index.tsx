import { useEffect, useState } from 'react';
import AdminLayout from '@/components/admin/admin-layout';
import ProductList from '@/components/admin/product-list';
import { deleteProduct, fetchProducts } from '@/lib/product-api';
import type { Product } from '@/types/product';

export default function ProductsIndex() {
    const [products, setProducts] = useState<Product[]>([]);
    const [loading, setLoading] = useState<boolean>(true);
    const [error, setError] = useState<string>('');

    const loadProducts = async () => {
        try {
            setLoading(true);
            const data = await fetchProducts();
            setProducts(data);
            setError('');
        } catch {
            setError('Gagal mengambil daftar produk.');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        void loadProducts();
    }, []);

    const handleDelete = async (id: number) => {
        const confirmed = window.confirm('Yakin ingin menghapus produk ini?');
        if (!confirmed) return;

        try {
            await deleteProduct(id);
            await loadProducts();
        } catch {
            setError('Gagal menghapus produk.');
        }
    };

    return (
        <AdminLayout title="Produk">
            <section className="mb-4 grid gap-4 md:grid-cols-3">
                <article className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
                    <p className="text-sm text-slate-500">Total Produk</p>
                    <p className="text-2xl font-bold text-slate-900">
                        {loading ? '-' : products.length}
                    </p>
                </article>
                <article className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm md:col-span-2">
                    <p className="text-sm text-slate-500">Tips Admin</p>
                    <p className="text-sm text-slate-700">
                        Gunakan thumbnail yang jelas dan kategori yang konsisten agar katalog lebih rapi.
                    </p>
                </article>
            </section>
            <ProductList
                products={products}
                loading={loading}
                error={error}
                onDelete={handleDelete}
            />
        </AdminLayout>
    );
}
