import { useState, useEffect } from 'react';
import { collection, getDocs, query, orderBy } from 'firebase/firestore';
import { db } from '@/firebase';
import { Mail, Calendar, User } from 'lucide-react';

export default function AdminMessages() {
  const [messages, setMessages] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchMessages = async () => {
      try {
        const q = query(collection(db, 'messages'), orderBy('createdAt', 'desc'));
        const snap = await getDocs(q);
        setMessages(snap.docs.map(doc => ({ id: doc.id, ...doc.data() })));
      } catch (error) {
        console.error('Error fetching messages:', error);
      } finally {
        setIsLoading(false);
      }
    };
    fetchMessages();
  }, []);

  return (
    <div className="space-y-8">
      <h1 className="text-3xl font-bold text-zinc-900 dark:text-white">Contact Messages</h1>

      {isLoading ? (
        <div className="flex justify-center py-12">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-green-600"></div>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6">
          {messages.length === 0 ? (
            <p className="text-center text-zinc-500 py-12">No messages found.</p>
          ) : (
            messages.map((msg) => (
              <div key={msg.id} className="bg-white dark:bg-zinc-900 p-8 rounded-3xl shadow-sm border dark:border-zinc-800 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <div className="flex items-center space-x-4">
                    <div className="w-12 h-12 bg-zinc-100 dark:bg-zinc-800 rounded-full flex items-center justify-center">
                      <User className="w-6 h-6 text-zinc-500" />
                    </div>
                    <div>
                      <h3 className="font-bold text-zinc-900 dark:text-white">{msg.name}</h3>
                      <p className="text-sm text-zinc-500 flex items-center"><Mail className="w-3 h-3 mr-1" /> {msg.email}</p>
                    </div>
                  </div>
                  <div className="flex items-center text-xs text-zinc-400">
                    <Calendar className="w-3 h-3 mr-1" />
                    {new Date(msg.createdAt).toLocaleString()}
                  </div>
                </div>
                <div className="pt-4 border-t dark:border-zinc-800">
                  <p className="text-sm font-bold text-zinc-900 dark:text-white mb-2">Subject: {msg.subject}</p>
                  <p className="text-zinc-600 dark:text-zinc-400 text-sm leading-relaxed">{msg.message}</p>
                </div>
              </div>
            ))
          )}
        </div>
      )}
    </div>
  );
}
