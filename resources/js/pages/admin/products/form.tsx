import AdminLayout from '@/components/admin/admin-layout';
import ProductForm from '@/components/admin/product-form';

type ProductFormPageProps = {
    id?: number;
};

export default function ProductFormPage({ id }: ProductFormPageProps) {
    return (
        <AdminLayout title={id ? 'Edit Produk' : 'Tambah Produk'}>
            <ProductForm id={id} />
        </AdminLayout>
    );
}
