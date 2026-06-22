import { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import api from '../services/api';

export default function CategoriesPage() {
  const queryClient = useQueryClient();
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');

  const { data: categories } = useQuery({
    queryKey: ['categories'],
    queryFn: () => api.get('/categories').then((r) => r.data.data),
  });

  const createMutation = useMutation({
    mutationFn: (data) => api.post('/categories', data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['categories'] });
      setName('');
      setDescription('');
    },
  });

  const deleteMutation = useMutation({
    mutationFn: (id) => api.delete(`/categories/${id}`),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['categories'] }),
  });

  return (
    <div>
      <h2 className="text-2xl font-bold">Categories</h2>
      <form
        className="card mt-6 flex flex-wrap gap-4"
        onSubmit={(e) => {
          e.preventDefault();
          createMutation.mutate({ name, slug: name.toLowerCase().replace(/\s+/g, '-'), description });
        }}
      >
        <input className="input max-w-xs" placeholder="Category name" value={name} onChange={(e) => setName(e.target.value)} required />
        <input className="input max-w-md flex-1" placeholder="Description" value={description} onChange={(e) => setDescription(e.target.value)} />
        <button className="btn-primary" type="submit">Add</button>
      </form>

      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {categories?.map((c) => (
          <div key={c._id} className="card flex items-start justify-between">
            <div>
              <h3 className="font-semibold">{c.name}</h3>
              <p className="mt-1 text-sm text-slate-500">{c.description}</p>
            </div>
            <button className="text-sm text-red-600" onClick={() => deleteMutation.mutate(c._id)}>Delete</button>
          </div>
        ))}
      </div>
    </div>
  );
}
