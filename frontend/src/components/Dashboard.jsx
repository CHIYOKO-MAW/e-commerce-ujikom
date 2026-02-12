import { Link } from 'react-router-dom';
import { useEffect, useState } from 'react';
import api from '../api';

export default function Dashboard() {
  const [stats, setStats] = useState({
    total: 0,
    latest: null,
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const loadSummary = async () => {
      try {
        setLoading(true);
        const response = await api.get('/products');
        const products = response.data.data || [];

        setStats({
          total: products.length,
          latest: products[0] || null,
        });
        setError('');
      } catch {
        setError('Gagal memuat ringkasan dashboard.');
      } finally {
        setLoading(false);
      }
    };

    loadSummary();
  }, []);

  return (
    <div className="dashboard">
      {error && <div className="error">{error}</div>}

      {loading ? (
        <div className="card">
          <p>Memuat dashboard...</p>
        </div>
      ) : (
        <>
          <div className="dashboard-grid">
            <div className="card stat-card">
              <p className="stat-label">Total Produk</p>
              <p className="stat-value">{stats.total}</p>
            </div>
          </div>

          <div className="card">
            <h2>Produk Terbaru</h2>
            {stats.latest ? (
              <div className="latest-product">
                <img
                  src={stats.latest.thumbnail}
                  alt={stats.latest.nama_produk}
                  className="thumbnail"
                />
                <div>
                  <p>
                    <strong>{stats.latest.nama_produk}</strong>
                  </p>
                  <p>Kategori: {stats.latest.kategori}</p>
                  <p>Harga: Rp {Number(stats.latest.harga).toLocaleString('id-ID')}</p>
                  <Link to={`/products/${stats.latest.id}`} className="btn btn-muted">
                    Lihat Detail
                  </Link>
                </div>
              </div>
            ) : (
              <p>Belum ada produk.</p>
            )}
          </div>
        </>
      )}
    </div>
  );
}
