import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import api from '../api';

export default function ProductDetail() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const response = await api.get(`/products/${id}`);
        setProduct(response.data.data);
      } catch {
        setError('Gagal mengambil detail produk.');
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [id]);

  if (loading) {
    return <div className="card"><p>Memuat detail...</p></div>;
  }

  if (error) {
    return <div className="card"><div className="error">{error}</div><Link to="/products" className="btn btn-muted">Kembali</Link></div>;
  }

  if (!product) {
    return <div className="card"><p>Produk tidak ditemukan.</p><Link to="/products" className="btn btn-muted">Kembali</Link></div>;
  }

  return (
    <div className="card">
      <h2>Detail Produk</h2>
      <img src={product.thumbnail} alt={product.nama_produk} className="thumbnail" />
      <p><strong>Nama:</strong> {product.nama_produk}</p>
      <p><strong>Kategori:</strong> {product.kategori}</p>
      <p><strong>Harga:</strong> Rp {Number(product.harga).toLocaleString('id-ID')}</p>
      <div className="actions">
        <Link to={`/products/${product.id}/edit`} className="btn btn-warning">Edit</Link>
        <Link to="/products" className="btn btn-muted">Kembali</Link>
      </div>
    </div>
  );
}
