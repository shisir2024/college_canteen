import { useEffect, useState } from 'react';
import Navbar from '../components/layout/Navbar';
import Sidebar from '../components/layout/Sidebar';
import api from '../utils/api';
import toast from 'react-hot-toast';
import Loader from '../components/common/Loader';
import { BarChart3, TrendingUp, DollarSign, Trophy, Calendar, Filter, RotateCcw } from 'lucide-react';

const Reports = () => {
  const [reports, setReports] = useState(null);
  const [loading, setLoading] = useState(true);
  const [from, setFrom] = useState('');
  const [to, setTo] = useState('');

  const fetchReports = async (fromDate = from, toDate = to) => {
    setLoading(true);
    try {
      const params = {};
      if (fromDate) params.from = fromDate;
      if (toDate) params.to = toDate;
      const { data } = await api.get('/admin/reports', { params });
      setReports(data);
    } catch {
      toast.error('Failed to load reports');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchReports(); }, []);

  const medals = ['🥇', '🥈', '🥉', '4️⃣', '5️⃣'];

  return (
    <div className="min-h-screen bg-canteen-light font-sans">
      <Navbar />
      <div className="flex">
        <Sidebar />
        <main className="flex-1 p-6 lg:p-10">
          <div className="max-w-7xl mx-auto animate-fade-in-up">
            <div className="mb-10 flex flex-col md:flex-row md:items-end justify-between gap-6">
              <div>
                <h1 className="text-4xl font-extrabold text-canteen-dark tracking-tight">Reports & Analytics</h1>
                <p className="text-gray-500 mt-2 font-medium">Gain insights into your canteen's performance.</p>
              </div>
              
              {/* Date Filter */}
              <div className="bg-white p-3 rounded-2xl shadow-sm border border-gray-100 flex flex-wrap md:flex-nowrap items-center gap-3">
                <div className="flex items-center gap-2 px-3 py-2 bg-gray-50 rounded-xl border border-gray-100">
                  <Calendar size={16} className="text-gray-400" />
                  <input type="date" value={from} onChange={e => setFrom(e.target.value)} className="bg-transparent border-none outline-none text-sm font-bold text-gray-700" title="From Date" />
                </div>
                <span className="text-gray-400 font-medium">to</span>
                <div className="flex items-center gap-2 px-3 py-2 bg-gray-50 rounded-xl border border-gray-100">
                  <Calendar size={16} className="text-gray-400" />
                  <input type="date" value={to} onChange={e => setTo(e.target.value)} className="bg-transparent border-none outline-none text-sm font-bold text-gray-700" title="To Date" />
                </div>
                <div className="flex gap-2">
                  <button onClick={() => fetchReports(from, to)} className="p-2.5 bg-orange-100 hover:bg-orange-500 text-orange-600 hover:text-white rounded-xl transition-colors shadow-sm" title="Apply Filter">
                    <Filter size={18} />
                  </button>
                  <button onClick={() => { setFrom(''); setTo(''); fetchReports('', ''); }} className="p-2.5 bg-gray-100 hover:bg-gray-200 text-gray-600 rounded-xl transition-colors shadow-sm" title="Reset Filter">
                    <RotateCcw size={18} />
                  </button>
                </div>
              </div>
            </div>

            {loading ? <Loader /> : (
              <>
                {/* Summary Cards */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                  <div className="bg-gradient-to-br from-blue-500 to-indigo-600 rounded-[2rem] p-8 text-white shadow-lg shadow-blue-500/20 relative overflow-hidden group">
                    <div className="absolute right-0 top-0 w-32 h-32 bg-white/10 rounded-full blur-2xl -translate-y-1/2 translate-x-1/2 group-hover:scale-150 transition-transform duration-700"></div>
                    <div className="flex items-center gap-4 relative z-10">
                      <div className="bg-white/20 p-4 rounded-2xl backdrop-blur-sm border border-white/10">
                        <BarChart3 className="text-white" size={32} />
                      </div>
                      <div>
                        <p className="text-blue-100 font-medium tracking-wide uppercase text-sm mb-1">Total Orders</p>
                        <p className="text-4xl font-black tracking-tight">{reports?.totalOrders || 0}</p>
                      </div>
                    </div>
                  </div>
                  
                  <div className="bg-gradient-to-br from-emerald-400 to-teal-500 rounded-[2rem] p-8 text-white shadow-lg shadow-emerald-500/20 relative overflow-hidden group">
                    <div className="absolute right-0 top-0 w-32 h-32 bg-white/10 rounded-full blur-2xl -translate-y-1/2 translate-x-1/2 group-hover:scale-150 transition-transform duration-700"></div>
                    <div className="flex items-center gap-4 relative z-10">
                      <div className="bg-white/20 p-4 rounded-2xl backdrop-blur-sm border border-white/10">
                        <DollarSign className="text-white" size={32} />
                      </div>
                      <div>
                        <p className="text-emerald-50 font-medium tracking-wide uppercase text-sm mb-1">Total Revenue</p>
                        <p className="text-4xl font-black tracking-tight">₹{reports?.totalRevenue || 0}</p>
                      </div>
                    </div>
                  </div>
                  
                  <div className="bg-gradient-to-br from-purple-500 to-fuchsia-600 rounded-[2rem] p-8 text-white shadow-lg shadow-purple-500/20 relative overflow-hidden group">
                    <div className="absolute right-0 top-0 w-32 h-32 bg-white/10 rounded-full blur-2xl -translate-y-1/2 translate-x-1/2 group-hover:scale-150 transition-transform duration-700"></div>
                    <div className="flex items-center gap-4 relative z-10">
                      <div className="bg-white/20 p-4 rounded-2xl backdrop-blur-sm border border-white/10">
                        <TrendingUp className="text-white" size={32} />
                      </div>
                      <div>
                        <p className="text-purple-100 font-medium tracking-wide uppercase text-sm mb-1">Avg Order Value</p>
                        <p className="text-4xl font-black tracking-tight">₹{reports?.totalOrders ? Math.round(reports.totalRevenue / reports.totalOrders) : 0}</p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
                  {/* Order Status */}
                  <div className="bg-white rounded-[2rem] p-8 shadow-sm border border-gray-100 h-full flex flex-col">
                    <h2 className="text-xl font-bold mb-8 text-gray-800 flex items-center gap-3">
                      <div className="p-2 bg-blue-50 text-blue-500 rounded-xl">
                        <BarChart3 size={20} />
                      </div>
                      Order Status Distribution
                    </h2>
                    <div className="space-y-6 flex-1 flex flex-col justify-center">
                      {reports?.ordersByStatus?.map(({ _id, count }) => {
                        const percentage = reports.totalOrders ? (count / reports.totalOrders) * 100 : 0;
                        return (
                          <div key={_id}>
                            <div className="flex justify-between mb-2">
                              <span className="capitalize font-bold text-gray-700">{_id}</span>
                              <span className="font-bold text-gray-900">{count} <span className="text-gray-400 font-medium">({percentage.toFixed(1)}%)</span></span>
                            </div>
                            <div className="w-full bg-gray-100 rounded-full h-4 overflow-hidden">
                              <div className={`h-full rounded-full transition-all duration-1000 ${
                                _id === 'completed' ? 'bg-gradient-to-r from-emerald-400 to-teal-400' :
                                _id === 'cancelled' ? 'bg-gradient-to-r from-red-400 to-rose-400' :
                                'bg-gradient-to-r from-orange-400 to-amber-400'
                              }`} style={{ width: `${percentage}%` }} />
                            </div>
                          </div>
                        );
                      })}
                      {(!reports?.ordersByStatus || reports.ordersByStatus.length === 0) && (
                        <div className="text-center py-10 bg-gray-50 rounded-2xl border border-dashed border-gray-200">
                          <p className="text-gray-500 font-medium">No order data available for this period.</p>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Top 5 Items */}
                  <div className="bg-white rounded-[2rem] p-8 shadow-sm border border-gray-100 h-full flex flex-col">
                    <h2 className="text-xl font-bold mb-6 text-gray-800 flex items-center gap-3">
                      <div className="p-2 bg-yellow-50 text-yellow-500 rounded-xl">
                        <Trophy size={20} />
                      </div>
                      Top Selling Items
                    </h2>
                    <div className="space-y-4 flex-1">
                      {reports?.topItems?.map((item, index) => (
                        <div key={item.name} className="flex items-center justify-between p-4 bg-gray-50 rounded-2xl hover:bg-orange-50/50 transition-colors border border-gray-100">
                          <div className="flex items-center gap-4">
                            <span className="text-3xl drop-shadow-sm w-10 text-center">{medals[index]}</span>
                            <div>
                              <p className="font-extrabold text-gray-800 text-lg">{item.name}</p>
                              <p className="text-sm text-gray-500 font-medium">{item.totalSold} units sold</p>
                            </div>
                          </div>
                          <div className="text-right bg-white px-4 py-2 rounded-xl shadow-sm border border-gray-100">
                            <p className="font-black text-emerald-600">₹{item.revenue}</p>
                            <p className="text-[10px] uppercase font-bold text-gray-400 tracking-wider">Revenue</p>
                          </div>
                        </div>
                      ))}
                      {(!reports?.topItems || reports.topItems.length === 0) && (
                        <div className="text-center py-10 bg-gray-50 rounded-2xl border border-dashed border-gray-200 h-full flex items-center justify-center">
                          <p className="text-gray-500 font-medium">No sales data recorded yet.</p>
                        </div>
                      )}
                    </div>
                  </div>
                </div>

                {/* Daily Revenue */}
                <div className="bg-white rounded-[2rem] p-8 shadow-sm border border-gray-100">
                  <h2 className="text-xl font-bold mb-6 text-gray-800 flex items-center gap-3">
                    <div className="p-2 bg-green-50 text-green-500 rounded-xl">
                      <TrendingUp size={20} />
                    </div>
                    Daily Revenue Breakdown
                  </h2>
                  <div className="bg-gray-50 rounded-2xl p-2 border border-gray-100">
                    <div className="max-h-80 overflow-y-auto pr-2 custom-scrollbar">
                      {reports?.dailyRevenue?.length === 0 ? (
                        <div className="text-center py-10">
                          <p className="text-gray-500 font-medium">No daily revenue data available.</p>
                        </div>
                      ) : (
                        <div className="space-y-2">
                          {reports?.dailyRevenue?.map(({ _id, revenue, count }) => (
                            <div key={_id} className="flex justify-between items-center p-4 bg-white rounded-xl border border-gray-100 hover:shadow-sm transition-all hover:border-orange-200 group">
                              <div className="flex items-center gap-3">
                                <div className="w-10 h-10 rounded-full bg-gray-50 flex items-center justify-center border border-gray-100 group-hover:bg-orange-50 group-hover:border-orange-100 transition-colors">
                                  <Calendar size={16} className="text-gray-400 group-hover:text-orange-500" />
                                </div>
                                <span className="font-bold text-gray-700">{_id}</span>
                              </div>
                              <div className="flex items-center gap-6">
                                <div className="text-right">
                                  <p className="text-sm font-bold text-gray-400">{count} orders</p>
                                </div>
                                <div className="text-right min-w-[100px]">
                                  <p className="font-black text-lg text-emerald-600">₹{revenue}</p>
                                </div>
                              </div>
                            </div>
                          ))}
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

export default Reports;
