import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function SignupPage() {
  const { signup } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({
    businessName: '',
    name: '',
    email: '',
    password: '',
    phone: '',
    industry: '',
    address: '',
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      await signup(form);
      navigate('/');
    } catch (err) {
      setError(err.response?.data?.message || 'Signup failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-100 px-4 py-8">
      <div className="card w-full max-w-lg">
        <h2 className="text-2xl font-bold">Create your business</h2>
        <p className="mt-1 text-sm text-slate-500">Start your WhatsApp AI chatbot in minutes</p>

        <form onSubmit={handleSubmit} className="mt-6 grid gap-4 sm:grid-cols-2">
          {error && <div className="col-span-full rounded-lg bg-red-50 p-3 text-sm text-red-600">{error}</div>}
          <div className="col-span-full">
            <label className="label">Business Name</label>
            <input className="input" name="businessName" value={form.businessName} onChange={handleChange} required />
          </div>
          <div>
            <label className="label">Your Name</label>
            <input className="input" name="name" value={form.name} onChange={handleChange} required />
          </div>
          <div>
            <label className="label">Industry</label>
            <input className="input" name="industry" value={form.industry} onChange={handleChange} placeholder="Electronics, Medical..." />
          </div>
          <div>
            <label className="label">Email</label>
            <input className="input" type="email" name="email" value={form.email} onChange={handleChange} required />
          </div>
          <div>
            <label className="label">Phone</label>
            <input className="input" name="phone" value={form.phone} onChange={handleChange} />
          </div>
          <div className="col-span-full">
            <label className="label">Address</label>
            <input className="input" name="address" value={form.address} onChange={handleChange} />
          </div>
          <div className="col-span-full">
            <label className="label">Password</label>
            <input className="input" type="password" name="password" value={form.password} onChange={handleChange} required minLength={8} />
          </div>
          <div className="col-span-full">
            <button type="submit" className="btn-primary w-full" disabled={loading}>
              {loading ? 'Creating...' : 'Create Account'}
            </button>
          </div>
        </form>

        <p className="mt-4 text-center text-sm text-slate-500">
          Already have an account? <Link to="/login" className="text-brand-600 hover:underline">Sign in</Link>
        </p>
      </div>
    </div>
  );
}
