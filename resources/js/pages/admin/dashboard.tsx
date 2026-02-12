import { Link } from '@inertiajs/react';
import { useEffect, useMemo, useState } from 'react';
import AdminLayout from '@/components/admin/admin-layout';
import { fetchProducts } from '@/lib/product-api';
import type { Product } from '@/types/product';

const monthLabels = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'];

type RevenueSource = {
    label: string;
    value: number;
    color: string;
};

export default function AdminDashboard() {
    const [products, setProducts] = useState<Product[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        const loadProducts = async () => {
            try {
                const data = await fetchProducts();
                setProducts(data);
                setError('');
            } catch {
                setError('Gagal memuat data dashboard.');
            } finally {
                setLoading(false);
            }
        };

        void loadProducts();
    }, []);

    const analytics = useMemo(() => {
        const monthly = Array.from({ length: 12 }, () => 0);
        const now = new Date();

        for (const product of products) {
            const date = product.created_at ? new Date(product.created_at) : now;
            const month = Number.isNaN(date.getTime()) ? now.getMonth() : date.getMonth();
            monthly[month] += Number(product.harga || 0);
        }

        const annual = monthly.reduce((sum, value) => sum + value, 0);
        const currentMonth = monthly[now.getMonth()] ?? 0;
        const tasksProgress = products.length === 0
            ? 0
            : Math.round((products.filter((item) => Boolean(item.thumbnail)).length / products.length) * 100);
        const pendingRequests = Math.max(0, 18 - products.length);

        const byCategory = products.reduce<Record<string, number>>((acc, product) => {
            const key = product.kategori || 'Lainnya';
            acc[key] = (acc[key] ?? 0) + 1;
            return acc;
        }, {});

        const sources: RevenueSource[] = Object.entries(byCategory)
            .slice(0, 3)
            .map(([label, count], index) => ({
                label,
                value: count,
                color: ['#3B82F6', '#14B8A6', '#06B6D4'][index % 3],
            }));

        if (sources.length === 0) {
            sources.push(
                { label: 'Direct', value: 1, color: '#3B82F6' },
                { label: 'Social', value: 1, color: '#14B8A6' },
                { label: 'Referral', value: 1, color: '#06B6D4' },
            );
        }

        const sourceTotal = sources.reduce((sum, source) => sum + source.value, 0);
        const sourceStops = sources.reduce(
            (acc, source) => {
                const start = acc.offset;
                const end = start + (source.value / sourceTotal) * 100;
                acc.stops.push(`${source.color} ${start}% ${end}%`);
                acc.offset = end;
                return acc;
            },
            { offset: 0, stops: [] as string[] },
        ).stops;

        const maxMonthly = Math.max(1, ...monthly);
        const chartWidth = 760;
        const chartHeight = 280;
        const paddingX = 32;
        const paddingY = 20;
        const innerWidth = chartWidth - paddingX * 2;
        const innerHeight = chartHeight - paddingY * 2;

        const points = monthly.map((value, index) => {
            const x = paddingX + (index / (monthly.length - 1)) * innerWidth;
            const y = paddingY + innerHeight - (value / maxMonthly) * innerHeight;
            return { x, y, value };
        });

        const linePath = points
            .map((point, index) => `${index === 0 ? 'M' : 'L'} ${point.x} ${point.y}`)
            .join(' ');

        const areaPath = `${linePath} L ${paddingX + innerWidth} ${paddingY + innerHeight} L ${paddingX} ${paddingY + innerHeight} Z`;

        return {
            monthly,
            annual,
            currentMonth,
            tasksProgress,
            pendingRequests,
            sources,
            sourceStops,
            points,
            linePath,
            areaPath,
            chartWidth,
            chartHeight,
            paddingX,
            paddingY,
            innerHeight,
            maxMonthly,
        };
    }, [products]);

    return (
        <AdminLayout title="Dashboard Admin Toko">
            <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
                <article className="rounded-xl border-l-4 border-blue-500 bg-white p-4 shadow-sm">
                    <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">Earnings (Monthly)</p>
                    <p className="mt-1 text-2xl font-bold text-slate-900">
                        {loading ? '-' : `Rp ${analytics.currentMonth.toLocaleString('id-ID')}`}
                    </p>
                </article>

                <article className="rounded-xl border-l-4 border-emerald-500 bg-white p-4 shadow-sm">
                    <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">Earnings (Annual)</p>
                    <p className="mt-1 text-2xl font-bold text-slate-900">
                        {loading ? '-' : `Rp ${analytics.annual.toLocaleString('id-ID')}`}
                    </p>
                </article>

                <article className="rounded-xl border-l-4 border-cyan-500 bg-white p-4 shadow-sm">
                    <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">Tasks</p>
                    <p className="mt-1 text-2xl font-bold text-slate-900">{loading ? '-' : `${analytics.tasksProgress}%`}</p>
                    <div className="mt-2 h-2 rounded-full bg-slate-200">
                        <div
                            className="h-2 rounded-full bg-cyan-500"
                            style={{ width: `${analytics.tasksProgress}%` }}
                        />
                    </div>
                </article>

                <article className="rounded-xl border-l-4 border-amber-400 bg-white p-4 shadow-sm">
                    <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">Pending Requests</p>
                    <p className="mt-1 text-2xl font-bold text-slate-900">{loading ? '-' : analytics.pendingRequests}</p>
                </article>
            </section>

            <section className="mt-4 grid gap-4 xl:grid-cols-[2fr_1fr]">
                <article className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
                    <div className="mb-4 flex items-center justify-between">
                        <h2 className="text-base font-semibold text-slate-900">Earnings Overview</h2>
                        <Link href="/products" className="rounded-lg bg-blue-600 px-3 py-2 text-xs font-semibold text-white">
                            Kelola Produk
                        </Link>
                    </div>

                    {error ? (
                        <p className="mb-3 rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700">{error}</p>
                    ) : null}

                    <div className="overflow-x-auto">
                        <svg viewBox={`0 0 ${analytics.chartWidth} ${analytics.chartHeight}`} className="h-[280px] w-full min-w-[620px]">
                            <defs>
                                <linearGradient id="earningsArea" x1="0" x2="0" y1="0" y2="1">
                                    <stop offset="0%" stopColor="#3B82F6" stopOpacity="0.35" />
                                    <stop offset="100%" stopColor="#3B82F6" stopOpacity="0.03" />
                                </linearGradient>
                            </defs>

                            {[0, 1, 2, 3, 4].map((line) => {
                                const y = analytics.paddingY + (line / 4) * analytics.innerHeight;
                                return (
                                    <line
                                        key={line}
                                        x1={analytics.paddingX}
                                        y1={y}
                                        x2={analytics.chartWidth - analytics.paddingX}
                                        y2={y}
                                        stroke="#e2e8f0"
                                        strokeWidth="1"
                                    />
                                );
                            })}

                            <path d={analytics.areaPath} fill="url(#earningsArea)" />
                            <path d={analytics.linePath} fill="none" stroke="#2563eb" strokeWidth="3" />

                            {analytics.points.map((point, index) => (
                                <circle key={index} cx={point.x} cy={point.y} r="3.5" fill="#1d4ed8" />
                            ))}
                        </svg>
                    </div>

                    <div className="mt-2 grid grid-cols-6 gap-2 text-center text-xs text-slate-500 sm:grid-cols-12">
                        {monthLabels.map((month) => (
                            <span key={month}>{month}</span>
                        ))}
                    </div>
                </article>

                <article className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
                    <h2 className="text-base font-semibold text-slate-900">Revenue Sources</h2>
                    <div className="mt-5 flex justify-center">
                        <div
                            className="relative h-52 w-52 rounded-full"
                            style={{
                                background: `conic-gradient(${analytics.sourceStops.join(', ')})`,
                            }}
                        >
                            <div className="absolute inset-8 rounded-full bg-white" />
                        </div>
                    </div>

                    <div className="mt-5 space-y-2">
                        {analytics.sources.map((source) => (
                            <div key={source.label} className="flex items-center justify-between rounded-lg bg-slate-50 px-3 py-2 text-sm">
                                <div className="flex items-center gap-2">
                                    <span className="inline-block h-2.5 w-2.5 rounded-full" style={{ backgroundColor: source.color }} />
                                    <span className="text-slate-700">{source.label}</span>
                                </div>
                                <span className="font-semibold text-slate-800">{source.value}</span>
                            </div>
                        ))}
                    </div>
                </article>
            </section>
        </AdminLayout>
    );
}
