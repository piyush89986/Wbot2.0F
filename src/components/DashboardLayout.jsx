import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const navItems = [
  { to: '/', label: 'Dashboard' },
  { to: '/products', label: 'Products' },
  { to: '/categories', label: 'Categories' },
  { to: '/knowledge', label: 'Knowledge Base' },
  { to: '/templates', label: 'Templates' },
  { to: '/conversations', label: 'Conversations' },
  { to: '/orders', label: 'Orders' },
  { to: '/whatsapp', label: 'WhatsApp' },
  { to: '/settings', label: 'Settings' },
];

export default function DashboardLayout() {
  const { business, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <div className="flex min-h-screen">
      <aside className="w-64 border-r border-slate-200 bg-white">
        <div className="border-b border-slate-200 p-6">
          <h1 className="text-lg font-bold text-brand-700">WhatsApp SaaS</h1>
          <p className="mt-1 truncate text-xs text-slate-500">{business?.businessName}</p>
        </div>
        <nav className="space-y-1 p-4">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              className={({ isActive }) =>
                `block rounded-lg px-3 py-2 text-sm font-medium ${
                  isActive ? 'bg-brand-50 text-brand-700' : 'text-slate-600 hover:bg-slate-50'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>
        <div className="absolute bottom-0 w-64 border-t border-slate-200 p-4">
          <button onClick={handleLogout} className="btn-secondary w-full">
            Logout
          </button>
        </div>
      </aside>
      <main className="flex-1 overflow-auto p-8">
        <Outlet />
      </main>
    </div>
  );
}
