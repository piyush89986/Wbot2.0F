import { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import api from '../services/api';

export default function WhatsAppPage() {
  const queryClient = useQueryClient();
  const [form, setForm] = useState({
    phoneNumberId: '',
    accessToken: '',
    businessAccountId: '',
    displayPhoneNumber: '',
    webhookVerifyToken: '',
  });

  useQuery({
    queryKey: ['whatsapp'],
    queryFn: () => api.get('/whatsapp').then((r) => {
      if (r.data.data) {
        setForm({
          phoneNumberId: r.data.data.phoneNumberId || '',
          accessToken: '',
          businessAccountId: r.data.data.businessAccountId || '',
          displayPhoneNumber: r.data.data.displayPhoneNumber || '',
          webhookVerifyToken: r.data.data.webhookVerifyToken || '',
        });
      }
      return r.data.data;
    }),
  });

  const saveMutation = useMutation({
    mutationFn: (data) => api.post('/whatsapp', data),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['whatsapp'] }),
  });

  return (
    <div>
      <h2 className="text-2xl font-bold">WhatsApp Settings</h2>
      <p className="text-slate-500">Connect Meta WhatsApp Business Cloud API</p>

      <div className="card mt-6">
        <h3 className="font-semibold">Webhook URL</h3>
        <code className="mt-2 block rounded bg-slate-100 p-3 text-sm">
          {import.meta.env.VITE_SERVER_URL || 'https://botback-1uh7.onrender.com'}/webhook/whatsapp
        </code>
        <p className="mt-2 text-xs text-slate-500">Add this URL in Meta Developer Console → WhatsApp → Configuration</p>
      </div>

      <form
        className="card mt-6 space-y-4"
        onSubmit={(e) => {
          e.preventDefault();
          saveMutation.mutate(form);
        }}
      >
        {['phoneNumberId', 'accessToken', 'businessAccountId', 'displayPhoneNumber', 'webhookVerifyToken'].map((field) => (
          <div key={field}>
            <label className="label capitalize">{field.replace(/([A-Z])/g, ' $1')}</label>
            <input
              className="input"
              type={field === 'accessToken' ? 'password' : 'text'}
              value={form[field]}
              onChange={(e) => setForm({ ...form, [field]: e.target.value })}
              required={field === 'phoneNumberId' || field === 'accessToken'}
            />
          </div>
        ))}
        <button className="btn-primary" type="submit" disabled={saveMutation.isPending}>
          {saveMutation.isPending ? 'Saving...' : 'Save Settings'}
        </button>
        {saveMutation.isSuccess && <p className="text-sm text-green-600">Settings saved!</p>}
      </form>
    </div>
  );
}
