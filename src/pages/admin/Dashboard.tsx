import { useState, useEffect } from 'react';
import { collection, getDocs, query, orderBy, limit } from 'firebase/firestore';
import { db } from '@/firebase';
import { MessageSquare, FileText, TrendingUp, Users } from 'lucide-react';

export default function AdminDashboard() {
  const [stats, setStats] = useState({ messages: 0, quotes: 0 });
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const messagesSnap = await getDocs(collection(db, 'messages'));
        const quotesSnap = await getDocs(collection(db, 'quotes'));
        setStats({
          messages: messagesSnap.size,
          quotes: quotesSnap.size,
        });
      } catch (error) {
        console.error('Error fetching stats:', error);
      } finally {
        setIsLoading(false);
      }
    };
    fetchStats();
  }, []);

  const cards = [
    { name: 'Total Messages', value: stats.messages, icon: MessageSquare, color: 'bg-blue-500' },
    { name: 'Quote Requests', value: stats.quotes, icon: FileText, color: 'bg-green-500' },
    { name: 'Growth', value: '+12%', icon: TrendingUp, color: 'bg-purple-500' },
    { name: 'Active Users', value: '1.2k', icon: Users, color: 'bg-orange-500' },
  ];

  return (
    <div className="space-y-8">
      <h1 className="text-3xl font-bold text-zinc-900 dark:text-white">Dashboard Overview</h1>
      
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {cards.map((card) => (
          <div key={card.name} className="bg-white dark:bg-zinc-900 p-6 rounded-3xl shadow-sm border dark:border-zinc-800 flex items-center space-x-4">
            <div className={`${card.color} p-4 rounded-2xl text-white`}>
              <card.icon className="w-6 h-6" />
            </div>
            <div>
              <p className="text-sm text-zinc-500 font-medium">{card.name}</p>
              <p className="text-2xl font-bold text-zinc-900 dark:text-white">{isLoading ? '...' : card.value}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-white dark:bg-zinc-900 p-8 rounded-3xl shadow-sm border dark:border-zinc-800">
          <h2 className="text-xl font-bold mb-6">Recent Activity</h2>
          <div className="space-y-4">
            {[1, 2, 3].map((i) => (
              <div key={i} className="flex items-center space-x-4 p-4 rounded-2xl bg-zinc-50 dark:bg-zinc-800/50">
                <div className="w-10 h-10 bg-green-100 dark:bg-green-900/30 rounded-full flex items-center justify-center">
                  <MessageSquare className="w-5 h-5 text-green-600" />
                </div>
                <div>
                  <p className="text-sm font-bold">New message received</p>
                  <p className="text-xs text-zinc-500">2 hours ago</p>
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="bg-white dark:bg-zinc-900 p-8 rounded-3xl shadow-sm border dark:border-zinc-800">
          <h2 className="text-xl font-bold mb-6">System Status</h2>
          <div className="space-y-6">
            {['Database', 'API', 'Storage', 'Authentication'].map((service) => (
              <div key={service} className="flex items-center justify-between">
                <span className="text-sm font-medium">{service}</span>
                <span className="flex items-center text-xs font-bold text-green-600 bg-green-50 dark:bg-green-900/20 px-3 py-1 rounded-full">
                  Operational
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
