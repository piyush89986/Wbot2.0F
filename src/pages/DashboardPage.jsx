import { useQuery } from '@tanstack/react-query';
import api from '../services/api';
import { useAuth } from '../context/AuthContext';

export default function DashboardPage() {
  const { business } = useAuth();

  const { data: products } = useQuery({
    queryKey: ['products'],
    queryFn: () => api.get('/products').then((r) => r.data.data),
  });

  const { data: conversations } = useQuery({
    queryKey: ['conversations'],
    queryFn: () => api.get('/conversations').then((r) => r.data.data),
  });

  const { data: orders } = useQuery({
    queryKey: ['orders'],
    queryFn: () => api.get('/orders').then((r) => r.data.data),
  });

  const stats = [
    { label: 'Products', value: products?.length || 0 },
    { label: 'Conversations', value: conversations?.length || 0 },
    { label: 'Orders', value: orders?.length || 0 },
    { label: 'WhatsApp', value: business?.whatsapp?.isConnected ? 'Connected' : 'Not Connected' },
  ];

  return (
    <div>
      <h2 className="text-2xl font-bold">Dashboard</h2>
      <p className="text-slate-500">Welcome to {business?.businessName}</p>

      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <div key={stat.label} className="card">
            <p className="text-sm text-slate-500">{stat.label}</p>
            <p className="mt-2 text-3xl font-bold text-brand-700">{stat.value}</p>
          </div>
        ))}
      </div>

      <div className="mt-8 card">
        <h3 className="font-semibold">Quick Start</h3>
        <ol className="mt-4 list-decimal space-y-2 pl-5 text-sm text-slate-600">
          <li>Configure WhatsApp settings under WhatsApp menu</li>
          <li>Add your products and categories</li>
          <li>Upload FAQs and knowledge base content</li>
          <li>Customize message templates</li>
          <li>Set webhook URL: <code className="rounded bg-slate-100 px-1">{import.meta.env.VITE_SERVER_URL || 'http://localhost:5000'}/webhook/whatsapp</code></li>
        </ol>
      </div>
    </div>
  );
}
