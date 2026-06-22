import { useQuery } from '@tanstack/react-query';
import api from '../services/api';

export default function ConversationsPage() {
  const { data: conversations, isLoading } = useQuery({
    queryKey: ['conversations'],
    queryFn: () => api.get('/conversations').then((r) => r.data.data),
  });

  return (
    <div>
      <h2 className="text-2xl font-bold">Conversations</h2>
      <p className="text-slate-500">WhatsApp chat history with customers</p>

      <div className="mt-6 space-y-4">
        {isLoading ? (
          <p className="text-slate-500">Loading...</p>
        ) : conversations?.length ? (
          conversations.map((conv) => (
            <div key={conv._id} className="card">
              <div className="flex justify-between items-start">
                <div>
                  <p className="font-medium text-slate-800">{conv.customerPhone}</p>
                  <p className="text-xs text-slate-500 mt-0.5">
                    Last intent: {conv.lastIntent || 'N/A'}
                  </p>
                </div>
                <span className="text-xs text-slate-400">
                  {new Date(conv.updatedAt).toLocaleString()}
                </span>
              </div>
            </div>
          ))
        ) : (
          <div className="card text-center py-12">
            <p className="text-slate-500">No conversations yet.</p>
            <p className="text-xs text-slate-400 mt-1">
              When customers message your WhatsApp bot, chats will appear here.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
