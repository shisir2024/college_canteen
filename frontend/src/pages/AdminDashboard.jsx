import { useEffect, useState } from 'react';
import Navbar from '../components/layout/Navbar';
import Sidebar from '../components/layout/Sidebar';
import api from '../utils/api';
import Loader from '../components/common/Loader';
import { Users, ShoppingBag, DollarSign, TrendingUp, Trophy } from 'lucide-react';

const AdminDashboard = () => {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get('/admin/reports').then(({ data }) => {
      setStats(data);
      setLoading(false);
    }).catch(() => setLoading(false));
  }, []);

  const cards = [
    { icon: ShoppingBag, label: 'Total Orders', value: stats?.totalOrders || 0, color: 'from-blue-500 to-indigo-600', shadow: 'shadow-blue-500/20' },
    { icon: DollarSign, label: 'Total Revenue', value: `₹${stats?.totalRevenue || 0}`, color: 'from-emerald-400 to-teal-500', shadow: 'shadow-emerald-500/20' },
    { icon: TrendingUp, label: 'Avg Order Value', value: `₹${stats?.totalOrders ? Math.round(stats.totalRevenue / stats.totalOrders) : 0}`, color: 'from-orange-400 to-amber-500', shadow: 'shadow-orange-500/20' }
  ];

  const medalColors = ['text-yellow-500', 'text-gray-400', 'text-amber-700', 'text-blue-400', 'text-green-400'];
  const medals = ['🥇', '🥈', '🥉', '4️⃣', '5️⃣'];

  return (
    <div className="min-h-screen bg-canteen-light font-sans">
      <Navbar />
      <div className="flex">
        <Sidebar />
        <main className="flex-1 p-6 lg:p-10">
          <div className="max-w-7xl mx-auto animate-fade-in-up">
            <div className="mb-10">
              <h1 className="text-4xl font-extrabold text-canteen-dark tracking-tight">Admin Dashboard</h1>
              <p className="text-gray-500 mt-2 font-medium">Overview of canteen performance and revenue.</p>
            </div>

            {loading ? <Loader /> : (
              <>
                {/* Stats Cards */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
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

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                  {/* Orders by Status */}
                  <div className="bg-white rounded-3xl p-8 shadow-sm border border-gray-100 relative overflow-hidden">
                    <div className="absolute right-0 top-0 w-40 h-40 bg-blue-50 rounded-full mix-blend-multiply filter blur-3xl opacity-50 -translate-y-1/2 translate-x-1/2 pointer-events-none"></div>
                    <h2 className="text-2xl font-bold mb-6 text-gray-800 relative z-10">Orders by Status</h2>
                    <div className="space-y-4 relative z-10">
                      {stats?.ordersByStatus?.map(({ _id, count }) => (
                        <div key={_id} className="flex justify-between items-center group p-3 hover:bg-gray-50 rounded-2xl transition-colors">
                          <div className="flex items-center gap-3">
                            <div className="w-2 h-2 rounded-full bg-orange-500"></div>
                            <span className="capitalize font-bold text-gray-700">{_id}</span>
                          </div>
                          <span className="bg-orange-50 text-orange-600 px-4 py-1.5 rounded-xl font-extrabold shadow-sm">{count}</span>
                        </div>
                      ))}
                      {(!stats?.ordersByStatus || stats.ordersByStatus.length === 0) && (
                        <div className="text-center py-10 bg-gray-50 rounded-2xl border border-dashed border-gray-200">
                          <p className="text-gray-500 font-medium">No orders yet</p>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Top Selling Items */}
                  <div className="bg-white rounded-3xl p-8 shadow-sm border border-gray-100 relative overflow-hidden">
                    <div className="absolute right-0 top-0 w-40 h-40 bg-yellow-50 rounded-full mix-blend-multiply filter blur-3xl opacity-50 -translate-y-1/2 translate-x-1/2 pointer-events-none"></div>
                    <h2 className="text-2xl font-bold mb-6 text-gray-800 flex items-center gap-3 relative z-10">
                      <div className="bg-yellow-100 p-2 rounded-xl">
                        <Trophy className="text-yellow-500" size={24} />
                      </div>
                      Top Selling Items
                    </h2>
                    <div className="space-y-4 relative z-10">
                      {stats?.topItems?.map((item, index) => (
                        <div key={item.name} className="flex items-center justify-between p-3 hover:bg-gray-50 rounded-2xl transition-colors">
                          <div className="flex items-center gap-4">
                            <span className="text-2xl drop-shadow-md">{medals[index]}</span>
                            <div>
                              <p className="font-bold text-gray-800">{item.name}</p>
                              <p className="text-xs font-semibold text-gray-400">{item.totalSold} units sold</p>
                            </div>
                          </div>
                          <span className="font-extrabold text-emerald-600 bg-emerald-50 px-3 py-1.5 rounded-xl">₹{item.revenue}</span>
                        </div>
                      ))}
                      {(!stats?.topItems || stats.topItems.length === 0) && (
                        <div className="text-center py-10 bg-gray-50 rounded-2xl border border-dashed border-gray-200">
                          <p className="text-gray-500 font-medium">No sales data yet</p>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </>
            )}
          </div>
        </main>
      </div>
    </div>
  );
};

export default AdminDashboard;
