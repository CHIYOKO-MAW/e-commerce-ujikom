import { Head, Link, usePage } from '@inertiajs/react';
import type { Product } from '@/types/product';
import type { SharedData } from '@/types';

type LandingProps = {
    canRegister: boolean;
    featuredProducts: Product[];
};

export default function Landing({ canRegister, featuredProducts }: LandingProps) {
    const { auth } = usePage<SharedData>().props;

    return (
        <>
            <Head title="Nusantara Elektronik" />
            <main className="min-h-screen bg-slate-50 text-slate-900">
                <header className="sticky top-0 z-20 border-b border-slate-200 bg-white/95 backdrop-blur">
                    <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-4">
                        <div className="flex items-center gap-3">
                            <div className="rounded-lg bg-blue-600 px-2 py-1 text-xs font-bold text-white">
                                NE
                            </div>
                            <div>
                                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-blue-600">
                                    E-Commerce
                                </p>
                                <h1 className="text-lg font-bold">Nusantara Elektronik</h1>
                            </div>
                        </div>
                        <nav className="flex items-center gap-2 text-sm">
                            <a href="#" className="rounded-lg px-3 py-2 font-medium text-slate-700">
                                Beranda
                            </a>
                            <a href="#produk" className="rounded-lg px-3 py-2 font-medium text-slate-700">
                                Produk
                            </a>
                            <a href="#info" className="rounded-lg px-3 py-2 font-medium text-slate-700">
                                Tentang
                            </a>
                            <Link
                                href="/login"
                                className="rounded-lg bg-slate-900 px-3 py-2 font-medium text-white"
                            >
                                Masuk
                            </Link>
                            {canRegister && !auth.user ? (
                                <Link
                                    href="/register"
                                    className="rounded-lg bg-slate-200 px-3 py-2 font-medium text-slate-800"
                                >
                                    Daftar
                                </Link>
                            ) : null}
                        </nav>
                    </div>
                </header>

                <section className="bg-gradient-to-br from-blue-700 via-blue-600 to-cyan-500 text-white">
                    <div className="mx-auto grid max-w-7xl gap-8 px-4 py-14 md:grid-cols-[1.3fr_1fr] md:items-center">
                        <div>
                            <p className="mb-2 text-sm uppercase tracking-[0.2em] text-blue-100">
                                Solusi Gadget Harian
                            </p>
                            <h2 className="text-4xl font-black leading-tight md:text-5xl">
                                Belanja Elektronik Lebih Cepat dan Nyaman
                            </h2>
                            <p className="mt-4 max-w-2xl text-blue-100">
                                Temukan smartphone, aksesoris, dan perangkat elektronik terbaik
                                dengan harga kompetitif untuk kebutuhan harian Anda.
                            </p>
                            <div className="mt-6 flex flex-wrap gap-3">
                                <a
                                    href="#produk"
                                    className="rounded-lg bg-white px-4 py-2 text-sm font-semibold text-blue-700"
                                >
                                    Mulai Belanja
                                </a>
                            </div>
                        </div>
                        <div className="rounded-2xl bg-white/10 p-4 backdrop-blur">
                            <p className="text-sm text-blue-100">Kategori Populer</p>
                            <ul className="mt-3 space-y-2 text-sm">
                                <li className="rounded-lg bg-white/15 px-3 py-2">Smartphone</li>
                                <li className="rounded-lg bg-white/15 px-3 py-2">Aksesoris</li>
                                <li className="rounded-lg bg-white/15 px-3 py-2">Audio & Wearable</li>
                            </ul>
                        </div>
                    </div>
                </section>

                <section id="info" className="mx-auto max-w-7xl px-4 pt-10">
                    <article className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-blue-600">
                            Tentang Toko
                        </p>
                        <h3 className="mt-1 text-lg font-bold text-slate-900">
                            Landing page khusus pembeli
                        </h3>
                        <p className="mt-2 text-sm text-slate-600">
                            Halaman ini menampilkan katalog untuk pembeli. Akses admin tetap
                            tersedia melalui halaman login untuk pengelolaan produk.
                        </p>
                    </article>
                </section>

                <section id="produk" className="mx-auto max-w-7xl px-4 py-12">
                    <div className="mb-6 flex items-end justify-between">
                        <div>
                            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-blue-600">
                                Katalog
                            </p>
                            <h3 className="text-2xl font-bold">Produk Pilihan</h3>
                        </div>
                    </div>

                    {featuredProducts.length === 0 ? (
                        <div className="rounded-2xl border border-slate-200 bg-white p-6 text-slate-600 shadow-sm">
                            Produk belum tersedia. Admin bisa menambahkan produk dari dashboard.
                        </div>
                    ) : (
                        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                            {featuredProducts.map((product) => (
                                <article
                                    key={product.id}
                                    className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm"
                                >
                                    <Link href={`/produk/${product.id}`}>
                                        <img
                                            src={product.thumbnail}
                                            alt={product.nama_produk}
                                            className="h-44 w-full object-cover"
                                        />
                                    </Link>
                                    <div className="p-4">
                                        <p className="mb-1 text-xs font-semibold uppercase tracking-wide text-blue-600">
                                            {product.kategori}
                                        </p>
                                        <Link href={`/produk/${product.id}`} className="min-h-[48px] text-sm font-semibold text-slate-900 hover:text-blue-700">
                                            {product.nama_produk}
                                        </Link>
                                        <p className="mt-3 text-base font-bold text-slate-900">
                                            Rp {Number(product.harga).toLocaleString('id-ID')}
                                        </p>
                                        <div className="mt-3">
                                            <Link
                                                href={`/produk/${product.id}`}
                                                className="inline-block rounded-lg bg-slate-900 px-3 py-2 text-xs font-semibold text-white"
                                            >
                                                Lihat Detail
                                            </Link>
                                        </div>
                                    </div>
                                </article>
                            ))}
                        </div>
                    )}
                </section>
            </main>
        </>
    );
}
