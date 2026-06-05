import { useState, useEffect } from 'react';

const API = 'http://localhost:5000';

const STATUS_LABELS = {
  in_stock: { label: 'In stock', color: '#16a34a' },
  low_stock: { label: 'Low stock', color: '#d97706' },
  out_of_stock: { label: 'Out of stock', color: '#dc2626' },
};

function App() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [form, setForm] = useState({ name: '', quantity: 0, price: 0 });
  const [editId, setEditId] = useState(null);

  const fetchProducts = async () => {
    try {
      setLoading(true);
      const res = await fetch(`${API}/products`);
      const data = await res.json();
      setProducts(data);
    } catch {
      setError('Failed to load products');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchProducts(); }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    const method = editId ? 'PATCH' : 'POST';
    const url = editId ? `${API}/products/${editId}` : `${API}/products`;
    try {
      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...form, quantity: Number(form.quantity), price: Number(form.price) }),
      });
      if (!res.ok) {
        const err = await res.json();
        setError(err.error);
        return;
      }
      setForm({ name: '', quantity: 0, price: 0 });
      setEditId(null);
      fetchProducts();
    } catch {
      setError('Request failed');
    }
  };

  const handleEdit = (p) => {
    setEditId(p.id);
    setForm({ name: p.name, quantity: p.quantity, price: p.price });
  };

  const handleDelete = async (id) => {
    if (!confirm('Delete this product?')) return;
    await fetch(`${API}/products/${id}`, { method: 'DELETE' });
    fetchProducts();
  };

  const handleCancel = () => {
    setEditId(null);
    setForm({ name: '', quantity: 0, price: 0 });
  };

  return (
    <div style={{ maxWidth: 900, margin: '0 auto', padding: '2rem', fontFamily: 'sans-serif' }}>
      <h1 style={{ marginBottom: '1.5rem' }}>Inventory</h1>

      {/* Form */}
      <form onSubmit={handleSubmit} style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: '1.5rem' }}>
        <input
          placeholder="Product name *"
          value={form.name}
          onChange={e => setForm(f => ({ ...f, name: e.target.value }))}
          required
          style={{ flex: 2, minWidth: 160, padding: '8px 12px', border: '1px solid #ccc', borderRadius: 6 }}
        />
        <input
          type="number" min="0" placeholder="Quantity"
          value={form.quantity}
          onChange={e => setForm(f => ({ ...f, quantity: e.target.value }))}
          style={{ flex: 1, minWidth: 90, padding: '8px 12px', border: '1px solid #ccc', borderRadius: 6 }}
        />
        <input
          type="number" min="0" step="0.01" placeholder="Price"
          value={form.price}
          onChange={e => setForm(f => ({ ...f, price: e.target.value }))}
          style={{ flex: 1, minWidth: 90, padding: '8px 12px', border: '1px solid #ccc', borderRadius: 6 }}
        />
        <button type="submit" style={{ padding: '8px 20px', background: '#2563eb', color: '#fff', border: 'none', borderRadius: 6, cursor: 'pointer' }}>
          {editId ? 'Update' : 'Add'}
        </button>
        {editId && (
          <button type="button" onClick={handleCancel} style={{ padding: '8px 16px', border: '1px solid #ccc', borderRadius: 6, cursor: 'pointer' }}>
            Cancel
          </button>
        )}
      </form>

      {error && <p style={{ color: 'red', marginBottom: '1rem' }}>{error}</p>}

      {/* Table */}
      {loading ? (
        <p>Loading...</p>
      ) : (
        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead>
            <tr style={{ background: '#f3f4f6', textAlign: 'left' }}>
              {['Name', 'Qty', 'Price', 'Status', 'Created', 'Actions'].map(h => (
                <th key={h} style={{ padding: '10px 12px', borderBottom: '1px solid #e5e7eb', fontWeight: 600 }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {products.map(p => {
              const s = STATUS_LABELS[p.status] || STATUS_LABELS.in_stock;
              return (
                <tr key={p.id} style={{ borderBottom: '1px solid #e5e7eb' }}>
                  <td style={{ padding: '10px 12px' }}>{p.name}</td>
                  <td style={{ padding: '10px 12px' }}>{p.quantity}</td>
                  <td style={{ padding: '10px 12px' }}>${Number(p.price).toFixed(2)}</td>
                  <td style={{ padding: '10px 12px' }}>
                    <span style={{ background: s.color + '22', color: s.color, padding: '2px 10px', borderRadius: 12, fontSize: 13, fontWeight: 500 }}>
                      {s.label}
                    </span>
                  </td>
                  <td style={{ padding: '10px 12px', fontSize: 13, color: '#6b7280' }}>
                    {new Date(p.created_at).toLocaleDateString()}
                  </td>
                  <td style={{ padding: '10px 12px', display: 'flex', gap: 8 }}>
                    <button onClick={() => handleEdit(p)} style={{ padding: '4px 12px', border: '1px solid #2563eb', color: '#2563eb', background: 'none', borderRadius: 5, cursor: 'pointer' }}>Edit</button>
                    <button onClick={() => handleDelete(p.id)} style={{ padding: '4px 12px', border: '1px solid #dc2626', color: '#dc2626', background: 'none', borderRadius: 5, cursor: 'pointer' }}>Delete</button>
                  </td>
                </tr>
              );
            })}
            {!products.length && (
              <tr><td colSpan={6} style={{ padding: '2rem', textAlign: 'center', color: '#9ca3af' }}>No products yet</td></tr>
            )}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default App;