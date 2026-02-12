import { Link } from '@inertiajs/react';
import type { Product } from '@/types/product';

type ProductListProps = {
    products: Product[];
    loading: boolean;
    error: string;
    onDelete: (id: number) => Promise<void>;
};

export default function ProductList({
    products,
    loading,
    error,
    onDelete,
}: ProductListProps) {
    return (
        <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
                <h2 className="text-lg font-semibold text-slate-900">Daftar Produk</h2>
                <Link
                    href="/products/create"
                    className="rounded-lg bg-green-600 px-3 py-2 text-sm font-medium text-white"
                >
                    Tambah Produk
                </Link>
            </div>

            {error ? <p className="mb-3 text-sm text-red-600">{error}</p> : null}

            {loading ? (
                <p className="text-sm text-slate-600">Memuat data produk...</p>
            ) : (
                <div className="overflow-x-auto">
                    <table className="w-full border-collapse text-left text-sm text-slate-900 [&_td]:text-slate-900 [&_th]:text-slate-700">
                        <thead>
                            <tr className="border-b border-slate-200 bg-slate-50 text-slate-700">
                                <th className="p-3">Thumbnail</th>
                                <th className="p-3">Kategori</th>
                                <th className="p-3">Nama Produk</th>
                                <th className="p-3">Harga</th>
                                <th className="p-3">Aksi</th>
                            </tr>
                        </thead>
                        <tbody>
                            {products.length === 0 ? (
                                <tr>
                                    <td colSpan={5} className="p-4 text-slate-500">
                                        Belum ada produk.
                                    </td>
                                </tr>
                            ) : (
                                products.map((product) => (
                                    <tr key={product.id} className="border-b border-slate-100">
                                        <td className="p-3">
                                            <img
                                                src={product.thumbnail || 'https://via.placeholder.com/64x64?text=No+Image'}
                                                alt={product.nama_produk || 'Produk'}
                                                className="h-16 w-16 rounded-lg border border-slate-200 object-cover"
                                            />
                                        </td>
                                        <td className="p-3">{product.kategori || '-'}</td>
                                        <td className="p-3">{product.nama_produk || '-'}</td>
                                        <td className="p-3">
                                            Rp {Number(product.harga || 0).toLocaleString('id-ID')}
                                        </td>
                                        <td className="p-3">
                                            <div className="flex flex-wrap gap-2">
                                                <Link
                                                    href={`/products/${product.id}`}
                                                    className="rounded-md bg-slate-200 px-2 py-1 text-xs font-medium text-slate-900"
                                                >
                                                    Detail
                                                </Link>
                                                <Link
                                                    href={`/products/${product.id}/edit`}
                                                    className="rounded-md bg-amber-500 px-2 py-1 text-xs font-medium text-white"
                                                >
                                                    Edit
                                                </Link>
                                                <button
                                                    type="button"
                                                    onClick={() => onDelete(product.id)}
                                                    className="rounded-md bg-red-600 px-2 py-1 text-xs font-medium text-white"
                                                >
                                                    Hapus
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>
            )}
        </section>
    );
}
