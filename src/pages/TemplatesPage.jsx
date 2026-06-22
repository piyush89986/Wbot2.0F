import { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import api from '../services/api';

const TEMPLATE_TYPES = ['product_card', 'product_carousel', 'product_details', 'interactive_buttons', 'list_message', 'call_to_action', 'text'];

export default function TemplatesPage() {
  const queryClient = useQueryClient();
  const [form, setForm] = useState({
    name: '',
    type: 'product_card',
    body: '*{{name}} {{model}}*\n\n{{price}}\n\n{{stock}}\n\nFeatures:\n{{features}}',
    footer: '',
    isDefault: true,
  });

  const { data: templates } = useQuery({
    queryKey: ['templates'],
    queryFn: () => api.get('/templates').then((r) => r.data.data),
  });

  const createMutation = useMutation({
    mutationFn: (data) => api.post('/templates', data),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['templates'] }),
  });

  const deleteMutation = useMutation({
    mutationFn: (id) => api.delete(`/templates/${id}`),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['templates'] }),
  });

  return (
    <div>
      <h2 className="text-2xl font-bold">Message Templates</h2>
      <p className="text-slate-500">Dynamic WhatsApp templates — no hardcoded messages</p>

      <form
        className="card mt-6 space-y-4"
        onSubmit={(e) => {
          e.preventDefault();
          createMutation.mutate(form);
        }}
      >
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="label">Template Name</label>
            <input className="input" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required />
          </div>
          <div>
            <label className="label">Type</label>
            <select className="input" value={form.type} onChange={(e) => setForm({ ...form, type: e.target.value })}>
              {TEMPLATE_TYPES.map((t) => (
                <option key={t} value={t}>{t.replace(/_/g, ' ')}</option>
              ))}
            </select>
          </div>
        </div>
        <div>
          <label className="label">Body (use {'{{variable}}'} placeholders)</label>
          <textarea className="input font-mono text-xs" rows={6} value={form.body} onChange={(e) => setForm({ ...form, body: e.target.value })} />
        </div>
        <button className="btn-primary" type="submit">Save Template</button>
      </form>

      <div className="mt-6 space-y-4">
        {templates?.map((t) => (
          <div key={t._id} className="card">
            <div className="flex justify-between">
              <div>
                <h3 className="font-semibold">{t.name}</h3>
                <span className="text-xs text-brand-600">{t.type}</span>
                {t.isDefault && <span className="ml-2 text-xs text-green-600">Default</span>}
                <pre className="mt-2 whitespace-pre-wrap rounded bg-slate-50 p-3 text-xs">{t.body}</pre>
              </div>
              <button className="text-sm text-red-600" onClick={() => deleteMutation.mutate(t._id)}>Delete</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
