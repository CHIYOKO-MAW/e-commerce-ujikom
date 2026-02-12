import { useEffect, useState } from 'react';
import AdminLayout from '@/components/admin/admin-layout';
import ProductDetail from '@/components/admin/product-detail';
import { fetchProduct } from '@/lib/product-api';
import type { Product } from '@/types/product';

type ProductShowPageProps = {
    id: number;
};

export default function ProductShowPage({ id }: ProductShowPageProps) {
    const [product, setProduct] = useState<Product | null>(null);
    const [loading, setLoading] = useState<boolean>(true);
    const [error, setError] = useState<string>('');

    useEffect(() => {
        const loadProduct = async () => {
            try {
                const data = await fetchProduct(id);
                setProduct(data);
                setError('');
            } catch {
                setError('Gagal mengambil detail produk.');
            } finally {
                setLoading(false);
            }
        };

        void loadProduct();
    }, [id]);

    return (
        <AdminLayout title="Detail Produk">
            <ProductDetail product={product} loading={loading} error={error} />
        </AdminLayout>
    );
}
