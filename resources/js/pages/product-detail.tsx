import { Head, Link } from '@inertiajs/react';
import { useEffect, useMemo, useState } from 'react';
import { fetchProduct } from '@/lib/product-api';
import type { Product } from '@/types/product';

type ProductDetailPageProps = {
    id: number;
};

export default function ProductDetailPage({ id }: ProductDetailPageProps) {
    const [product, setProduct] = useState<Product | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [qty, setQty] = useState(1);

    useEffect(() => {
        const load = async () => {
            try {
                setLoading(true);
                const result = await fetchProduct(id);
                setProduct(result);
                setError('');
            } catch {
                setError('Produk tidak ditemukan atau gagal dimuat.');
            } finally {
                setLoading(false);
            }
        };

        void load();
    }, [id]);

    const meta = useMemo(() => {
        if (!product) {
            return {
                sold: 0,
                rating: 0,
                stock: 0,
                status: 'Offline',
            };
        }

        return {
            sold: 120 + product.id * 17,
            rating: Number((4.6 + (product.id % 3) * 0.1).toFixed(1)),
            stock: Math.max(5, 90 - product.id * 3),
            status: 'Online',
        };
    }, [product]);

    if (loading) {
        return <div className="mx-auto max-w-7xl px-4 py-10 text-sm text-slate-600">Memuat detail produk...</div>;
    }

    if (error || !product) {
        return (
            <div className="mx-auto max-w-7xl px-4 py-10">
                <p className="rounded-lg bg-red-50 px-4 py-3 text-sm text-red-700">
                    {error || 'Produk tidak ditemukan.'}
                </p>
                <Link href="/" className="mt-4 inline-block rounded-lg bg-slate-900 px-4 py-2 text-sm font-medium text-white">
                    Kembali ke Landing
                </Link>
            </div>
        );
    }

    return (
        <>
            <Head title={`Detail Produk - ${product.nama_produk}`} />
            <main className="min-h-screen bg-slate-50">
                <header className="border-b border-slate-200 bg-white">
                    <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4">
                        <Link href="/" className="text-lg font-bold text-slate-900">
                            Nusantara Elektronik
                        </Link>
                        <Link href="/" className="rounded-lg bg-slate-900 px-4 py-2 text-sm font-medium text-white">
                            Kembali Belanja
                        </Link>
                    </div>
                </header>

                <section className="mx-auto grid max-w-7xl gap-5 px-4 py-8 lg:grid-cols-[1.1fr_1fr]">
                    <article className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                        <img
                            src={product.thumbnail || 'https://via.placeholder.com/600x600?text=Produk'}
                            alt={product.nama_produk}
                            className="h-[420px] w-full rounded-xl border border-slate-200 object-cover"
                        />
                    </article>

                    <article className="space-y-4">
                        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                            <p className="text-xs font-semibold uppercase tracking-wide text-blue-600">
                                {product.kategori || 'Elektronik'}
                            </p>
                            <h1 className="mt-1 text-2xl font-bold text-slate-900">{product.nama_produk}</h1>
                            <p className="mt-2 text-3xl font-black text-slate-900">
                                Rp {Number(product.harga).toLocaleString('id-ID')}
                            </p>

                            <div className="mt-3 flex flex-wrap gap-2 text-xs">
                                <span className="rounded-full bg-amber-100 px-3 py-1 font-semibold text-amber-700">
                                    Rating {meta.rating}/5
                                </span>
                                <span className="rounded-full bg-emerald-100 px-3 py-1 font-semibold text-emerald-700">
                                    {meta.sold} Terjual
                                </span>
                                <span className="rounded-full bg-sky-100 px-3 py-1 font-semibold text-sky-700">
                                    Stok {meta.stock}
                                </span>
                            </div>

                            <p className="mt-4 text-sm leading-relaxed text-slate-600">
                                {product.nama_produk} merupakan produk {product.kategori.toLowerCase()} pilihan dengan kualitas unggulan.
                                Cocok untuk kebutuhan harian maupun profesional dengan dukungan purna jual resmi toko.
                            </p>
                        </div>

                        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                            <h2 className="text-sm font-semibold uppercase tracking-wide text-slate-500">Informasi Toko</h2>
                            <p className="mt-2 text-lg font-bold text-slate-900">Nusantara Official Store</p>
                            <div className="mt-2 flex flex-wrap gap-2 text-xs">
                                <span className="rounded-full bg-emerald-100 px-3 py-1 font-semibold text-emerald-700">
                                    Status: {meta.status}
                                </span>
                                <span className="rounded-full bg-slate-100 px-3 py-1 font-semibold text-slate-700">
                                    Respon cepat
                                </span>
                                <span className="rounded-full bg-slate-100 px-3 py-1 font-semibold text-slate-700">
                                    Garansi resmi
                                </span>
                            </div>
                        </div>

                        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                            <label htmlFor="qty" className="mb-2 block text-sm font-medium text-slate-700">
                                Jumlah
                            </label>
                            <input
                                id="qty"
                                type="number"
                                min={1}
                                max={meta.stock}
                                value={qty}
                                onChange={(event) => setQty(Math.max(1, Number(event.target.value || 1)))}
                                className="mb-4 w-28 rounded-lg border border-slate-300 px-3 py-2 text-sm"
                            />
                            <div className="grid gap-2 sm:grid-cols-3">
                                <button
                                    type="button"
                                    className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-800"
                                >
                                    + Keranjang
                                </button>
                                <button
                                    type="button"
                                    className="rounded-lg bg-orange-500 px-4 py-2 text-sm font-semibold text-white"
                                >
                                    Checkout
                                </button>
                                <button
                                    type="button"
                                    className="rounded-lg bg-slate-900 px-4 py-2 text-sm font-semibold text-white"
                                >
                                    Chat Penjual
                                </button>
                            </div>
                        </div>
                    </article>
                </section>
            </main>
        </>
    );
}
