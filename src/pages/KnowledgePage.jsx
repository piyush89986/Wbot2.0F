import { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import api from '../services/api';

const KB_TYPES = ['faq', 'return_policy', 'warranty_policy', 'business_info', 'installation', 'service_info', 'product_description', 'general'];

export default function KnowledgePage() {
  const queryClient = useQueryClient();
  const [form, setForm] = useState({ title: '', content: '', type: 'faq' });

  const { data: items } = useQuery({
    queryKey: ['knowledge'],
    queryFn: () => api.get('/knowledge').then((r) => r.data.data),
  });

  const createMutation = useMutation({
    mutationFn: (data) => api.post('/knowledge', data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['knowledge'] });
      setForm({ title: '', content: '', type: 'faq' });
    },
  });

  const deleteMutation = useMutation({
    mutationFn: (id) => api.delete(`/knowledge/${id}`),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['knowledge'] }),
  });

  return (
    <div>
      <h2 className="text-2xl font-bold">Knowledge Base</h2>
      <p className="text-slate-500">FAQs, policies, and business info (synced to Pinecone)</p>

      <form
        className="card mt-6 space-y-4"
        onSubmit={(e) => {
          e.preventDefault();
          createMutation.mutate(form);
        }}
      >
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="label">Title</label>
            <input className="input" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} required />
          </div>
          <div>
            <label className="label">Type</label>
            <select className="input" value={form.type} onChange={(e) => setForm({ ...form, type: e.target.value })}>
              {KB_TYPES.map((t) => (
                <option key={t} value={t}>{t.replace(/_/g, ' ')}</option>
              ))}
            </select>
          </div>
        </div>
        <div>
          <label className="label">Content</label>
          <textarea className="input" rows={4} value={form.content} onChange={(e) => setForm({ ...form, content: e.target.value })} required />
        </div>
        <button className="btn-primary" type="submit">Add to Knowledge Base</button>
      </form>

      <div className="mt-6 space-y-4">
        {items?.map((item) => (
          <div key={item._id} className="card">
            <div className="flex items-start justify-between">
              <div>
                <span className="rounded-full bg-brand-50 px-2 py-0.5 text-xs text-brand-700">{item.type}</span>
                <h3 className="mt-2 font-semibold">{item.title}</h3>
                <p className="mt-1 text-sm text-slate-600">{item.content}</p>
              </div>
              <button className="text-sm text-red-600" onClick={() => deleteMutation.mutate(item._id)}>Delete</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
