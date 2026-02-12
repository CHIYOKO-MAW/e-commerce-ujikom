import { useEffect, useMemo, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import api from '../api';

const defaultForm = {
  thumbnail_url: '',
  thumbnail_file: null,
  kategori: '',
  nama_produk: '',
  harga: '',
};

export default function ProductForm() {
  const { id } = useParams();
  const navigate = useNavigate();
  const isEdit = useMemo(() => Boolean(id), [id]);

  const [form, setForm] = useState(defaultForm);
  const [thumbnailMode, setThumbnailMode] = useState('url');
  const [loading, setLoading] = useState(isEdit);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [validationErrors, setValidationErrors] = useState([]);
  const [currentThumbnail, setCurrentThumbnail] = useState('');

  useEffect(() => {
    if (!isEdit) return;

    const fetchProduct = async () => {
      try {
        const response = await api.get(`/products/${id}`);
        const product = response.data.data;
        setForm({
          thumbnail_url: product.thumbnail || '',
          thumbnail_file: null,
          kategori: product.kategori || '',
          nama_produk: product.nama_produk || '',
          harga: String(product.harga || ''),
        });
        setCurrentThumbnail(product.thumbnail || '');
        setThumbnailMode('url');
        setError('');
        setValidationErrors([]);
      } catch {
        setError('Gagal mengambil detail produk.');
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [id, isEdit]);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleFileChange = (event) => {
    const file = event.target.files?.[0] || null;
    setForm((prev) => ({ ...prev, thumbnail_file: file }));
  };

  const handleModeChange = (mode) => {
    setThumbnailMode(mode);
    setError('');
    setValidationErrors([]);

    if (mode === 'url') {
      setForm((prev) => ({ ...prev, thumbnail_file: null }));
      return;
    }

    setForm((prev) => ({ ...prev, thumbnail_url: '' }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setSubmitting(true);
    setError('');
    setValidationErrors([]);

    try {
      if (thumbnailMode === 'file') {
        const payload = new FormData();
        if (form.thumbnail_file) {
          payload.append('thumbnail_file', form.thumbnail_file);
        }
        payload.append('kategori', form.kategori);
        payload.append('nama_produk', form.nama_produk);
        payload.append('harga', form.harga);

        if (isEdit) {
          payload.append('_method', 'PUT');
          await api.post(`/products/${id}`, payload);
        } else {
          await api.post('/products', payload);
        }
      } else {
        const payload = {
          thumbnail_url: form.thumbnail_url,
          kategori: form.kategori,
          nama_produk: form.nama_produk,
          harga: form.harga,
        };

        if (isEdit) {
          await api.put(`/products/${id}`, payload);
        } else {
          await api.post('/products', payload);
        }
      }

      navigate('/products');
    } catch (err) {
      const message = err?.response?.data?.message || 'Validasi gagal atau server error.';
      const errors = err?.response?.data?.errors || {};
      setError(message);
      setValidationErrors(Object.values(errors).flat());
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return <div className="card"><p>Memuat form...</p></div>;
  }

  return (
    <div className="card">
      <h2>{isEdit ? 'Edit Produk' : 'Tambah Produk'}</h2>
      {error && <div className="error">{error}</div>}
      {validationErrors.length > 0 && (
        <ul className="error-list">
          {validationErrors.map((item, index) => (
            <li key={`${item}-${index}`}>{item}</li>
          ))}
        </ul>
      )}

      {isEdit && currentThumbnail && (
        <div className="current-thumbnail">
          <p>Thumbnail Saat Ini:</p>
          <img src={currentThumbnail} alt="Thumbnail saat ini" className="thumbnail" />
        </div>
      )}

      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Sumber Thumbnail</label>
          <div className="actions">
            <button
              type="button"
              className={`btn ${thumbnailMode === 'url' ? 'btn-primary' : 'btn-muted'}`}
              onClick={() => handleModeChange('url')}
            >
              Gunakan URL
            </button>
            <button
              type="button"
              className={`btn ${thumbnailMode === 'file' ? 'btn-primary' : 'btn-muted'}`}
              onClick={() => handleModeChange('file')}
            >
              Upload File
            </button>
          </div>
        </div>

        <div className="form-group">
          <label>Thumbnail</label>
          {thumbnailMode === 'url' ? (
            <input
              name="thumbnail_url"
              value={form.thumbnail_url}
              onChange={handleChange}
              placeholder="https://..."
              required
            />
          ) : (
            <input
              name="thumbnail_file"
              type="file"
              accept=".jpg,.jpeg,.png,.webp,image/jpeg,image/png,image/webp"
              onChange={handleFileChange}
              required
            />
          )}
        </div>

        <div className="form-group">
          <label>Kategori</label>
          <input
            name="kategori"
            value={form.kategori}
            onChange={handleChange}
            placeholder="Elektronik"
            required
          />
        </div>

        <div className="form-group">
          <label>Nama Produk</label>
          <input
            name="nama_produk"
            value={form.nama_produk}
            onChange={handleChange}
            placeholder="Nama produk"
            required
          />
        </div>

        <div className="form-group">
          <label>Harga</label>
          <input
            name="harga"
            type="number"
            min="0"
            step="0.01"
            value={form.harga}
            onChange={handleChange}
            required
          />
        </div>

        <div className="actions">
          <button type="submit" className="btn btn-primary" disabled={submitting}>
            {submitting ? 'Menyimpan...' : 'Simpan'}
          </button>
          <Link to="/products" className="btn btn-muted">Kembali</Link>
        </div>
      </form>
    </div>
  );
}
