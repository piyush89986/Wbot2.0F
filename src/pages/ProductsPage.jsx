import { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import api from '../services/api';

const emptyProduct = {
  name: '',
  model: '',
  brand: '',
  category: '',
  price: '',
  stock: true,
  description: '',
  features: '',
  warranty: '',
  images: [],
};

export default function ProductsPage() {
  const queryClient = useQueryClient();
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState(emptyProduct);
  const [csvText, setCsvText] = useState('');

  const { data: products, isLoading } = useQuery({
    queryKey: ['products'],
    queryFn: () => api.get('/products').then((r) => r.data.data),
  });

  const createMutation = useMutation({
    mutationFn: (data) => api.post('/products', data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['products'] });
      setShowForm(false);
      setForm(emptyProduct);
    },
  });

  const deleteMutation = useMutation({
    mutationFn: (id) => api.delete(`/products/${id}`),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['products'] }),
  });

  const bulkMutation = useMutation({
    mutationFn: (products) => api.post('/products/bulk', { products }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['products'] });
      setCsvText('');
    },
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    createMutation.mutate({
      ...form,
      price: Number(form.price),
      features: form.features.split(',').map((f) => f.trim()).filter(Boolean),
    });
  };

  const handleCsvImport = () => {
    const lines = csvText.trim().split('\n');
    const headers = lines[0].split(',').map((h) => h.trim());
    const products = lines.slice(1).map((line) => {
      const values = line.split(',');
      const obj = {};
      headers.forEach((h, i) => {
        obj[h] = values[i]?.trim();
      });
      if (obj.price) obj.price = Number(obj.price);
      if (obj.features) obj.features = obj.features.split('|').map((f) => f.trim());
      if (obj.stock) obj.stock = obj.stock === 'true';
      return obj;
    });
    bulkMutation.mutate(products);
  };

  const handleImageUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const fd = new FormData();
    fd.append('file', file);
    const { data } = await api.post('/upload', fd);
    setForm({ ...form, images: [...form.images, data.data.url] });
  };

  return (
    <div>
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold">Products</h2>
          <p className="text-slate-500">Manage your product catalog</p>
        </div>
        <button className="btn-primary" onClick={() => setShowForm(!showForm)}>
          {showForm ? 'Cancel' : 'Add Product'}
        </button>
      </div>

      {showForm && (
        <form onSubmit={handleSubmit} className="card mt-6 grid gap-4 sm:grid-cols-2">
          {['name', 'model', 'brand', 'category', 'price', 'warranty'].map((field) => (
            <div key={field}>
              <label className="label capitalize">{field}</label>
              <input className="input" value={form[field]} onChange={(e) => setForm({ ...form, [field]: e.target.value })} required={field === 'name' || field === 'price'} />
            </div>
          ))}
          <div className="col-span-full">
            <label className="label">Description</label>
            <textarea className="input" rows={2} value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} />
          </div>
          <div className="col-span-full">
            <label className="label">Features (comma separated)</label>
            <input className="input" value={form.features} onChange={(e) => setForm({ ...form, features: e.target.value })} placeholder="Turbo Cooling, 5 Star Rating" />
          </div>
          <div>
            <label className="label">Image</label>
            <input type="file" accept="image/*" onChange={handleImageUpload} />
          </div>
          <div className="col-span-full">
            <button type="submit" className="btn-primary" disabled={createMutation.isPending}>Save Product</button>
          </div>
        </form>
      )}

      <div className="card mt-6">
        <h3 className="font-semibold">CSV Import</h3>
        <p className="mt-1 text-xs text-slate-500">Headers: name,model,brand,category,price,stock,features (use | for multiple features)</p>
        <textarea className="input mt-3 font-mono text-xs" rows={4} value={csvText} onChange={(e) => setCsvText(e.target.value)} placeholder="name,model,brand,category,price,stock,features&#10;Voltas AC,2022,Voltas,AC,10000,true,Turbo Cooling|5 Star" />
        <button className="btn-secondary mt-2" onClick={handleCsvImport} disabled={bulkMutation.isPending}>Import CSV</button>
      </div>

      <div className="card mt-6 overflow-x-auto">
        {isLoading ? (
          <p>Loading...</p>
        ) : (
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b text-slate-500">
                <th className="pb-3 pr-4">Name</th>
                <th className="pb-3 pr-4">Brand</th>
                <th className="pb-3 pr-4">Price</th>
                <th className="pb-3 pr-4">Stock</th>
                <th className="pb-3">Actions</th>
              </tr>
            </thead>
            <tbody>
              {products?.map((p) => (
                <tr key={p._id} className="border-b border-slate-100">
                  <td className="py-3 pr-4 font-medium">{p.name} {p.model}</td>
                  <td className="py-3 pr-4">{p.brand}</td>
                  <td className="py-3 pr-4">₹{p.price?.toLocaleString('en-IN')}</td>
                  <td className="py-3 pr-4">{p.stock ? '✅' : '❌'}</td>
                  <td className="py-3">
                    <button className="text-sm text-red-600 hover:underline" onClick={() => deleteMutation.mutate(p._id)}>Delete</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}
