import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../api';

export default function ProductList() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const loadProducts = async () => {
    try {
      setLoading(true);
      const response = await api.get('/products');
      setProducts(response.data.data || []);
      setError('');
    } catch {
      setError('Gagal mengambil data produk. Pastikan backend berjalan.');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    const confirmed = window.confirm('Yakin ingin menghapus produk ini?');
    if (!confirmed) return;

    try {
      await api.delete(`/products/${id}`);
      await loadProducts();
    } catch {
      setError('Gagal menghapus produk.');
    }
  };

  useEffect(() => {
    loadProducts();
  }, []);

  return (
    <div className="card">
      <div className="actions" style={{ marginBottom: 12 }}>
        <Link to="/products/create" className="btn btn-primary">Tambah Produk</Link>
      </div>

      {error && <div className="error">{error}</div>}
      {loading ? (
        <p>Memuat data...</p>
      ) : (
        <table>
          <thead>
            <tr>
              <th>Thumbnail</th>
              <th>Kategori</th>
              <th>Nama Produk</th>
              <th>Harga</th>
              <th>Aksi</th>
            </tr>
          </thead>
          <tbody>
            {products.length === 0 ? (
              <tr>
                <td colSpan={5}>Belum ada produk.</td>
              </tr>
            ) : (
              products.map((product) => (
                <tr key={product.id}>
                  <td>
                    <img src={product.thumbnail} alt={product.nama_produk} className="thumbnail" />
                  </td>
                  <td>{product.kategori}</td>
                  <td>{product.nama_produk}</td>
                  <td>Rp {Number(product.harga).toLocaleString('id-ID')}</td>
                  <td>
                    <div className="actions">
                      <Link to={`/products/${product.id}`} className="btn btn-muted">Detail</Link>
                      <Link to={`/products/${product.id}/edit`} className="btn btn-warning">Edit</Link>
                      <button onClick={() => handleDelete(product.id)} className="btn btn-danger">Hapus</button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      )}
    </div>
  );
}
