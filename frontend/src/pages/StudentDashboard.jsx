import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/layout/Navbar';
import Sidebar from '../components/layout/Sidebar';
import { useAuth } from '../context/AuthContext';
import api from '../utils/api';
import { ShoppingBag, Clock, CheckCircle, TrendingUp, ArrowRight } from 'lucide-react';
import Loader from '../components/common/Loader';

const StudentDashboard = () => {
  const { user } = useAuth();
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get('/orders/user').then(({ data }) => {
      const pending = data.filter(o => o.status === 'pending' || o.status === 'preparing').length;
      const completed = data.filter(o => o.status === 'completed').length;
      const total = data.reduce((sum, o) => sum + o.totalAmount, 0);
      setStats({ total: data.length, pending, completed, totalSpent: total });
      setLoading(false);
    }).catch(() => setLoading(false));
  }, []);

  const cards = [
    { icon: ShoppingBag, label: 'Total Orders', value: stats?.total || 0, color: 'from-blue-500 to-indigo-600', shadow: 'shadow-blue-500/20' },
    { icon: Clock, label: 'Pending', value: stats?.pending || 0, color: 'from-amber-400 to-orange-500', shadow: 'shadow-orange-500/20' },
    { icon: CheckCircle, label: 'Completed', value: stats?.completed || 0, color: 'from-emerald-400 to-teal-500', shadow: 'shadow-emerald-500/20' },
    { icon: TrendingUp, label: 'Total Spent', value: `₹${stats?.totalSpent || 0}`, color: 'from-purple-500 to-pink-600', shadow: 'shadow-purple-500/20' }
  ];

  return (
    <div className="min-h-screen bg-canteen-light font-sans">
      <Navbar />
      <div className="flex">
        <Sidebar />
        <main className="flex-1 p-6 lg:p-10">
          <div className="max-w-7xl mx-auto animate-fade-in-up">
            <div className="mb-10 bg-white p-8 rounded-3xl shadow-sm border border-gray-100 relative overflow-hidden">
              <div className="absolute right-0 top-0 w-64 h-64 bg-orange-100 rounded-full mix-blend-multiply filter blur-3xl opacity-50 -translate-y-1/2 translate-x-1/3"></div>
              <div className="relative z-10">
                <h1 className="text-4xl font-extrabold text-canteen-dark mb-2 tracking-tight">Welcome Back, <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-500 to-amber-500">{user?.name}</span>! 👋</h1>
                <p className="text-gray-500 font-medium">Ready for some delicious food today?</p>
              </div>
            </div>

            {loading ? <Loader /> : (
              <>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
                  {cards.map(({ icon: Icon, label, value, color, shadow }) => (
                    <div key={label} className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100 hover:-translate-y-1 hover:shadow-lg transition-all duration-300">
                      <div className="flex items-center justify-between mb-4">
                        <div className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${color} flex items-center justify-center text-white shadow-lg ${shadow}`}>
                          <Icon size={24} />
                        </div>
                      </div>
                      <div>
                        <p className="text-3xl font-extrabold text-gray-800 mb-1">{value}</p>
                        <p className="text-sm font-bold text-gray-400 uppercase tracking-wider">{label}</p>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <Link to="/menu" className="group relative bg-white rounded-3xl p-8 shadow-sm border border-gray-100 hover:shadow-xl transition-all overflow-hidden flex items-center gap-8">
                    <div className="absolute inset-0 bg-gradient-to-r from-orange-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
                    <div className="w-24 h-24 rounded-full bg-orange-100 flex items-center justify-center shrink-0 group-hover:scale-110 group-hover:rotate-6 transition-transform duration-500">
                      <span className="text-5xl">🍽️</span>
                    </div>
                    <div className="relative z-10">
                      <h3 className="text-2xl font-bold text-gray-800 mb-2">Browse Menu</h3>
                      <p className="text-gray-500 font-medium mb-4">Explore our delicious offerings and specials today.</p>
                      <div className="flex items-center gap-2 text-orange-600 font-bold group-hover:translate-x-2 transition-transform">
                        Explore <ArrowRight size={20} />
                      </div>
                    </div>
                  </Link>

                  <Link to="/orders" className="group relative bg-white rounded-3xl p-8 shadow-sm border border-gray-100 hover:shadow-xl transition-all overflow-hidden flex items-center gap-8">
                    <div className="absolute inset-0 bg-gradient-to-r from-amber-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
                    <div className="w-24 h-24 rounded-full bg-amber-100 flex items-center justify-center shrink-0 group-hover:scale-110 group-hover:-rotate-6 transition-transform duration-500">
                      <span className="text-5xl">📍</span>
                    </div>
                    <div className="relative z-10">
                      <h3 className="text-2xl font-bold text-gray-800 mb-2">Track Order</h3>
                      <p className="text-gray-500 font-medium mb-4">Check your current order status in real-time.</p>
                      <div className="flex items-center gap-2 text-amber-600 font-bold group-hover:translate-x-2 transition-transform">
                        Track Now <ArrowRight size={20} />
                      </div>
                    </div>
                  </Link>
                </div>
              </>
            )}
          </div>
        </main>
      </div>
    </div>
  );
};

export default StudentDashboard;
