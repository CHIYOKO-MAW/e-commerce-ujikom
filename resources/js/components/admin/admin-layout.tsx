import { Head, Link, usePage } from '@inertiajs/react';
import { type ReactNode } from 'react';
import type { SharedData } from '@/types';

type AdminLayoutProps = {
    title: string;
    children: ReactNode;
};

export default function AdminLayout({ title, children }: AdminLayoutProps) {
    const { auth } = usePage<SharedData>().props;
    const { url } = usePage();
    const isDashboard = url.startsWith('/dashboard');
    const isProducts = url.startsWith('/products');

    return (
        <>
            <Head title={title} />
            <main className="min-h-screen bg-slate-100">
                <div className="mx-auto flex max-w-7xl gap-4 px-4 py-6">
                    <aside className="hidden w-72 shrink-0 rounded-2xl bg-slate-900 p-5 text-slate-100 shadow-lg lg:block">
                        <div>
                            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-cyan-300">
                                Admin Panel
                            </p>
                            <h1 className="mt-2 text-xl font-bold">Nusantara Elektronik</h1>
                            <p className="mt-1 text-sm text-slate-300">
                                Kelola toko, produk, dan katalog.
                            </p>
                        </div>
                        <nav className="mt-6 space-y-2">
                            <Link
                                href="/dashboard"
                                className={`block rounded-lg px-3 py-2 text-sm font-medium ${
                                    isDashboard
                                        ? 'bg-cyan-500 text-slate-950'
                                        : 'bg-slate-800 text-slate-200'
                                }`}
                            >
                                Dashboard
                            </Link>
                            <Link
                                href="/products"
                                className={`block rounded-lg px-3 py-2 text-sm font-medium ${
                                    isProducts
                                        ? 'bg-cyan-500 text-slate-950'
                                        : 'bg-slate-800 text-slate-200'
                                }`}
                            >
                                Produk
                            </Link>
                            <Link
                                href="/"
                                className="block rounded-lg bg-slate-800 px-3 py-2 text-sm font-medium text-slate-200"
                            >
                                Landing Page
                            </Link>
                        </nav>

                        <div className="mt-8 rounded-xl bg-slate-800 p-3">
                            <p className="text-xs text-slate-300">Login sebagai</p>
                            <p className="text-sm font-semibold">{auth.user?.name}</p>
                            <p className="text-xs text-slate-400">{auth.user?.email}</p>
                            <Link
                                href="/logout"
                                method="post"
                                as="button"
                                className="mt-3 w-full rounded-lg bg-red-600 px-3 py-2 text-sm font-medium text-white"
                            >
                                Logout
                            </Link>
                        </div>
                    </aside>

                    <section className="min-w-0 flex-1">
                        <header className="mb-4 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm lg:hidden">
                            <div className="flex flex-wrap items-center justify-between gap-2">
                                <h2 className="text-lg font-bold text-slate-900">Admin Toko</h2>
                                <Link
                                    href="/logout"
                                    method="post"
                                    as="button"
                                    className="rounded-lg bg-red-600 px-3 py-2 text-sm font-medium text-white"
                                >
                                    Logout
                                </Link>
                            </div>
                            <div className="mt-3 flex gap-2">
                                <Link
                                    href="/dashboard"
                                    className={`rounded-lg px-3 py-2 text-sm font-medium ${
                                        isDashboard
                                            ? 'bg-slate-900 text-white'
                                            : 'bg-slate-200 text-slate-800'
                                    }`}
                                >
                                    Dashboard
                                </Link>
                                <Link
                                    href="/products"
                                    className={`rounded-lg px-3 py-2 text-sm font-medium ${
                                        isProducts
                                            ? 'bg-blue-600 text-white'
                                            : 'bg-slate-200 text-slate-800'
                                    }`}
                                >
                                    Produk
                                </Link>
                            </div>
                        </header>

                        {children}
                    </section>
                </div>
            </main>
        </>
    );
}
