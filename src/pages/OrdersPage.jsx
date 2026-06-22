import { useQuery } from '@tanstack/react-query';
import api from '../services/api';

export default function OrdersPage() {
  const { data: orders, isLoading } = useQuery({
    queryKey: ['orders'],
    queryFn: () => api.get('/orders').then((r) => r.data.data),
  });

  return (
    <div>
      <h2 className="text-2xl font-bold">Orders</h2>
      <p className="text-slate-500">Customer orders from WhatsApp</p>

      <div className="card mt-6 overflow-x-auto">
        {isLoading ? (
          <p>Loading...</p>
        ) : orders?.length ? (
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b text-slate-500">
                <th className="pb-3 pr-4">Order #</th>
                <th className="pb-3 pr-4">Customer</th>
                <th className="pb-3 pr-4">Amount</th>
                <th className="pb-3">Status</th>
              </tr>
            </thead>
            <tbody>
              {orders.map((o) => (
                <tr key={o._id} className="border-b border-slate-100">
                  <td className="py-3 pr-4 font-medium">{o.orderNumber}</td>
                  <td className="py-3 pr-4">{o.customerPhone}</td>
                  <td className="py-3 pr-4">₹{o.totalAmount?.toLocaleString('en-IN')}</td>
                  <td className="py-3">
                    <span className="rounded-full bg-slate-100 px-2 py-0.5 text-xs">{o.status}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        ) : (
          <p className="text-slate-500">No orders yet</p>
        )}
      </div>
    </div>
  );
}
