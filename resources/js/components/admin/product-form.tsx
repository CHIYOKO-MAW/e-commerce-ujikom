import { Link } from '@inertiajs/react';
import { type FormEvent, useEffect, useState } from 'react';
import { createProduct, fetchProduct, updateProduct } from '@/lib/product-api';

type ProductFormProps = {
    id?: number;
};

type FormState = {
    thumbnail_url: string;
    thumbnail_file: File | null;
    kategori: string;
    nama_produk: string;
    harga: string;
};

const initialFormState: FormState = {
    thumbnail_url: '',
    thumbnail_file: null,
    kategori: '',
    nama_produk: '',
    harga: '',
};

export default function ProductForm({ id }: ProductFormProps) {
    const isEdit = typeof id === 'number';
    const [form, setForm] = useState<FormState>(initialFormState);
    const [thumbnailMode, setThumbnailMode] = useState<'url' | 'file'>('url');
    const [loading, setLoading] = useState<boolean>(isEdit);
    const [submitting, setSubmitting] = useState<boolean>(false);
    const [error, setError] = useState<string>('');
    const [errors, setErrors] = useState<string[]>([]);
    const [previewThumbnail, setPreviewThumbnail] = useState<string>('');

    useEffect(() => {
        if (!isEdit || !id) return;

        const loadProduct = async () => {
            try {
                setLoading(true);
                const product = await fetchProduct(id);
                setForm({
                    thumbnail_url: product.thumbnail,
                    thumbnail_file: null,
                    kategori: product.kategori,
                    nama_produk: product.nama_produk,
                    harga: String(product.harga),
                });
                setPreviewThumbnail(product.thumbnail);
            } catch {
                setError('Gagal mengambil data produk.');
            } finally {
                setLoading(false);
            }
        };

        void loadProduct();
    }, [id, isEdit]);

    const submit = async (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        setSubmitting(true);
        setError('');
        setErrors([]);

        try {
            if (isEdit && id) {
                await updateProduct(id, form, thumbnailMode === 'file');
            } else {
                await createProduct(form, thumbnailMode === 'file');
            }
            window.location.href = '/products';
        } catch (caughtError: unknown) {
            const message =
                caughtError instanceof Error
                    ? caughtError.message
                    : 'Terjadi kesalahan saat menyimpan.';
            setError(message);

            const details =
                caughtError &&
                typeof caughtError === 'object' &&
                'details' in caughtError
                    ? (caughtError.details as Record<string, string[]> | undefined)
                    : undefined;

            if (details) {
                setErrors(Object.values(details).flat());
            }
        } finally {
            setSubmitting(false);
        }
    };

    if (loading) {
        return (
            <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                <p className="text-sm text-slate-600">Memuat form produk...</p>
            </section>
        );
    }

    return (
        <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <h2 className="mb-4 text-lg font-semibold text-slate-900">
                {isEdit ? 'Edit Produk' : 'Tambah Produk'}
            </h2>

            {error ? <p className="mb-2 text-sm text-red-600">{error}</p> : null}
            {errors.length > 0 ? (
                <ul className="mb-3 list-disc pl-5 text-sm text-red-600">
                    {errors.map((item, index) => (
                        <li key={`${item}-${index}`}>{item}</li>
                    ))}
                </ul>
            ) : null}

            <form onSubmit={submit} className="grid gap-4 md:grid-cols-2">
                <div>
                    <p className="mb-2 text-sm font-medium text-slate-800">Sumber Thumbnail</p>
                    <div className="flex gap-2">
                        <button
                            type="button"
                            onClick={() => setThumbnailMode('url')}
                            className={`rounded-md px-3 py-2 text-sm font-medium ${
                                thumbnailMode === 'url'
                                    ? 'bg-blue-600 text-white'
                                    : 'bg-slate-200 text-slate-800'
                            }`}
                        >
                            Gunakan URL
                        </button>
                        <button
                            type="button"
                            onClick={() => {
                                setThumbnailMode('file');
                                setForm((previous) => ({
                                    ...previous,
                                    thumbnail_url: '',
                                }));
                            }}
                            className={`rounded-md px-3 py-2 text-sm font-medium ${
                                thumbnailMode === 'file'
                                    ? 'bg-blue-600 text-white'
                                    : 'bg-slate-200 text-slate-800'
                            }`}
                        >
                            Upload File
                        </button>
                    </div>
                </div>

                <div>
                    <label htmlFor="thumbnail" className="mb-1 block text-sm font-medium text-slate-800">
                        Thumbnail
                    </label>
                    {thumbnailMode === 'url' ? (
                        <input
                            id="thumbnail"
                            type="url"
                            value={form.thumbnail_url}
                            onChange={(event) =>
                                setForm((previous) => ({
                                    ...previous,
                                    thumbnail_url: event.target.value,
                                    thumbnail_file: null,
                                }))
                            }
                            placeholder="https://example.com/produk.jpg"
                            className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm"
                            required
                        />
                    ) : (
                        <input
                            id="thumbnail"
                            type="file"
                            accept=".jpg,.jpeg,.png,.webp,image/jpeg,image/png,image/webp"
                            onChange={(event) =>
                                setForm((previous) => ({
                                    ...previous,
                                    thumbnail_file: event.target.files?.[0] ?? null,
                                }))
                            }
                            className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm"
                            required
                        />
                    )}
                </div>

                {previewThumbnail && thumbnailMode === 'url' ? (
                    <div>
                        <p className="mb-1 text-xs text-slate-500">Thumbnail saat ini</p>
                        <img
                            src={previewThumbnail}
                            alt="Thumbnail saat ini"
                            className="h-24 w-24 rounded-lg border border-slate-200 object-cover"
                        />
                    </div>
                ) : null}

                <div>
                    <label htmlFor="kategori" className="mb-1 block text-sm font-medium text-slate-800">
                        Kategori
                    </label>
                    <input
                        id="kategori"
                        type="text"
                        value={form.kategori}
                        onChange={(event) =>
                            setForm((previous) => ({ ...previous, kategori: event.target.value }))
                        }
                        placeholder="Elektronik"
                        className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm"
                        required
                    />
                </div>

                <div>
                    <label htmlFor="nama_produk" className="mb-1 block text-sm font-medium text-slate-800">
                        Nama Produk
                    </label>
                    <input
                        id="nama_produk"
                        type="text"
                        value={form.nama_produk}
                        onChange={(event) =>
                            setForm((previous) => ({
                                ...previous,
                                nama_produk: event.target.value,
                            }))
                        }
                        placeholder="Nama produk"
                        className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm"
                        required
                    />
                </div>

                <div>
                    <label htmlFor="harga" className="mb-1 block text-sm font-medium text-slate-800">
                        Harga
                    </label>
                    <input
                        id="harga"
                        type="number"
                        min="0"
                        step="0.01"
                        value={form.harga}
                        onChange={(event) =>
                            setForm((previous) => ({ ...previous, harga: event.target.value }))
                        }
                        className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm"
                        required
                    />
                </div>

                <div className="flex gap-2 md:col-span-2">
                    <button
                        type="submit"
                        disabled={submitting}
                        className="rounded-lg bg-blue-600 px-3 py-2 text-sm font-medium text-white"
                    >
                        {submitting ? 'Menyimpan...' : 'Simpan'}
                    </button>
                    <Link
                        href="/products"
                        className="rounded-lg bg-slate-200 px-3 py-2 text-sm font-medium text-slate-800"
                    >
                        Kembali
                    </Link>
                </div>
            </form>
        </section>
    );
}
