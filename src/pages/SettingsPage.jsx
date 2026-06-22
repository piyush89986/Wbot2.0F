import { useState } from 'react';
import { useMutation } from '@tanstack/react-query';
import api from '../services/api';
import { useAuth } from '../context/AuthContext';

export default function SettingsPage() {
  const { business } = useAuth();
  const [form, setForm] = useState({
    businessName: business?.businessName || '',
    phone: business?.phone || '',
    address: business?.address || '',
    greetingMessage: business?.customization?.greetingMessage || '',
    outOfScopeMessage: business?.customization?.outOfScopeMessage || '',
    primaryColor: business?.theme?.primaryColor || '#2563eb',
  });

  const updateMutation = useMutation({
    mutationFn: (data) => api.put('/business', data),
  });

  const customizationMutation = useMutation({
    mutationFn: (data) => api.put('/business/customization', data),
  });

  const handleSave = () => {
    updateMutation.mutate({
      businessName: form.businessName,
      phone: form.phone,
      address: form.address,
    });
    customizationMutation.mutate({
      greetingMessage: form.greetingMessage,
      outOfScopeMessage: form.outOfScopeMessage,
      theme: { primaryColor: form.primaryColor },
    });
  };

  return (
    <div>
      <h2 className="text-2xl font-bold">Business Settings</h2>
      <p className="text-slate-500">Customize your brand without code changes</p>

      <div className="card mt-6 space-y-4">
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="label">Business Name</label>
            <input className="input" value={form.businessName} onChange={(e) => setForm({ ...form, businessName: e.target.value })} />
          </div>
          <div>
            <label className="label">Phone</label>
            <input className="input" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} />
          </div>
        </div>
        <div>
          <label className="label">Address</label>
          <input className="input" value={form.address} onChange={(e) => setForm({ ...form, address: e.target.value })} />
        </div>
        <div>
          <label className="label">Greeting Message</label>
          <textarea className="input" rows={2} value={form.greetingMessage} onChange={(e) => setForm({ ...form, greetingMessage: e.target.value })} />
        </div>
        <div>
          <label className="label">Out of Scope Message</label>
          <textarea className="input" rows={2} value={form.outOfScopeMessage} onChange={(e) => setForm({ ...form, outOfScopeMessage: e.target.value })} />
        </div>
        <div>
          <label className="label">Primary Color</label>
          <input type="color" value={form.primaryColor} onChange={(e) => setForm({ ...form, primaryColor: e.target.value })} />
        </div>
        <button className="btn-primary" onClick={handleSave}>Save Settings</button>
      </div>
    </div>
  );
}
