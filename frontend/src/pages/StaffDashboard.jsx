import { useEffect, useState } from 'react';
import Navbar from '../components/layout/Navbar';
import Sidebar from '../components/layout/Sidebar';
import OrderStatusBadge from '../components/common/OrderStatusBadge';
import api from '../utils/api';
import socket from '../utils/socket';
import toast from 'react-hot-toast';
import Loader from '../components/common/Loader';

const StaffDashboard = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  const fetchOrders = async (pageNum = page) => {
    try {
      setLoading(true);
      const { data } = await api.get(`/orders?page=${pageNum}&limit=20`);
      setOrders(data.orders);
      setTotalPages(data.totalPages);
      setPage(data.currentPage);
    } catch {
      toast.error('Failed to load orders');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOrders();

    socket.on('newOrder', (order) => {
      setOrders(prev => [order, ...prev]);
      toast.success(`New order from ${order.userId?.name}!`);
    });

    socket.on('orderStatusUpdate', (updated) => {
      setOrders(prev => prev.map(o => o._id === updated._id ? updated : o));
    });

    return () => {
      socket.off('newOrder');
      socket.off('orderStatusUpdate');
    };
  }, []);

  const updateStatus = async (orderId, status) => {
    try {
      const { data } = await api.patch(`/orders/${orderId}/status`, { status });
      setOrders(prev => prev.map(o => o._id === orderId ? data : o));
      toast.success('Order status updated');
    } catch {
      toast.error('Failed to update status');
    }
  };

  const pendingOrders = orders.filter(o => o.status === 'pending' || o.status === 'preparing');

  return (
    <div className="min-h-screen bg-canteen-light font-sans">
      <Navbar />
      <div className="flex">
        <Sidebar />
        <main className="flex-1 p-6 lg:p-10">
          <div className="max-w-7xl mx-auto animate-fade-in-up">
            <div className="mb-10">
              <h1 className="text-4xl font-extrabold text-canteen-dark tracking-tight">Staff Dashboard</h1>
              <p className="text-gray-500 mt-2 font-medium">Manage incoming orders efficiently.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
              <div className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100 hover:shadow-lg transition-all duration-300">
                <p className="text-sm font-bold text-gray-400 uppercase tracking-wider mb-2">Total Orders</p>
                <p className="text-4xl font-extrabold text-blue-600">{orders.length}</p>
              </div>
              <div className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100 hover:shadow-lg transition-all duration-300 relative overflow-hidden">
                <div className="absolute right-0 top-0 w-32 h-32 bg-orange-100 rounded-full mix-blend-multiply filter blur-2xl opacity-50 -translate-y-1/2 translate-x-1/2"></div>
                <p className="text-sm font-bold text-gray-400 uppercase tracking-wider mb-2 relative z-10">Pending</p>
                <p className="text-4xl font-extrabold text-orange-500 relative z-10">{pendingOrders.length}</p>
              </div>
              <div className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100 hover:shadow-lg transition-all duration-300 relative overflow-hidden">
                <div className="absolute right-0 top-0 w-32 h-32 bg-emerald-100 rounded-full mix-blend-multiply filter blur-2xl opacity-50 -translate-y-1/2 translate-x-1/2"></div>
                <p className="text-sm font-bold text-gray-400 uppercase tracking-wider mb-2 relative z-10">Completed Today</p>
                <p className="text-4xl font-extrabold text-emerald-500 relative z-10">
                  {orders.filter(o => o.status === 'completed').length}
                </p>
              </div>
            </div>

            <h2 className="text-2xl font-bold mb-6 text-canteen-dark">Recent Orders</h2>

            {loading ? (
              <Loader />
            ) : orders.length === 0 ? (
              <div className="text-center py-16 bg-white rounded-3xl border border-gray-100">
                <span className="text-6xl mb-4 block">📭</span>
                <p className="text-gray-500 text-lg font-medium">No orders yet</p>
              </div>
            ) : (
              <div className="space-y-6">
                {orders.map(order => (
                  <div key={order._id} className="bg-white rounded-3xl p-6 md:p-8 shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
                    <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6 gap-4 border-b border-gray-50 pb-6">
                      <div>
                        <p className="font-bold text-lg text-gray-800">{order.userId?.name}</p>
                        <p className="text-sm text-gray-500 font-medium">{order.userId?.email}</p>
                        <p className="text-xs text-gray-400 mt-1 font-semibold">{new Date(order.createdAt).toLocaleString()}</p>
                      </div>
                      <OrderStatusBadge status={order.status} />
                    </div>

                    <div className="mb-6 bg-gray-50 rounded-2xl p-4 border border-gray-100">
                      <h4 className="font-bold text-gray-700 mb-3 text-sm uppercase tracking-wider">Order Items</h4>
                      <div className="space-y-2">
                        {order.items.map((item, idx) => (
                          <div key={idx} className="flex justify-between text-sm font-medium">
                            <span className="text-gray-700">{item.name} <span className="text-gray-400 mx-1">x</span> {item.quantity}</span>
                            <span className="text-gray-900 font-bold">₹{item.price * item.quantity}</span>
                          </div>
                        ))}
                      </div>
                      <div className="border-t border-gray-200 mt-4 pt-4 flex justify-between font-extrabold text-lg">
                        <span className="text-gray-800">Total</span>
                        <span className="text-orange-500">₹{order.totalAmount}</span>
                      </div>
                    </div>

                    {order.status !== 'completed' && order.status !== 'cancelled' && (
                      <div className="flex gap-3">
                        {order.status === 'pending' && (
                          <button onClick={() => updateStatus(order._id, 'preparing')} className="btn-primary flex-1 py-3 bg-gradient-to-r from-orange-400 to-amber-500 hover:from-orange-500 hover:to-amber-600 shadow-[0_4px_14px_0_rgba(245,158,11,0.39)]">
                            Start Preparing
                          </button>
                        )}
                        {order.status === 'preparing' && (
                          <button onClick={() => updateStatus(order._id, 'ready')} className="btn-primary flex-1 py-3 bg-gradient-to-r from-emerald-400 to-teal-500 hover:from-emerald-500 hover:to-teal-600 shadow-[0_4px_14px_0_rgba(16,185,129,0.39)]">
                            Mark Ready
                          </button>
                        )}
                        {order.status === 'ready' && (
                          <button onClick={() => updateStatus(order._id, 'completed')} className="btn-primary flex-1 py-3 bg-gradient-to-r from-blue-500 to-indigo-600 hover:from-blue-600 hover:to-indigo-700 shadow-[0_4px_14px_0_rgba(59,130,246,0.39)]">
                            Complete Order
                          </button>
                        )}
                      </div>
                    )}
                  </div>
                ))}
                
                {totalPages > 1 && (
                  <div className="flex justify-between items-center mt-10 p-4 bg-white rounded-2xl shadow-sm border border-gray-100">
                    <button
                      onClick={() => fetchOrders(page - 1)}
                      disabled={page === 1}
                      className="px-6 py-2.5 bg-orange-50 text-orange-600 rounded-xl disabled:opacity-50 disabled:cursor-not-allowed font-bold hover:bg-orange-100 transition-colors"
                    >
                      Previous
                    </button>
                    <span className="text-gray-600 font-bold bg-gray-50 px-4 py-2 rounded-xl">Page {page} of {totalPages}</span>
                    <button
                      onClick={() => fetchOrders(page + 1)}
                      disabled={page === totalPages}
                      className="px-6 py-2.5 bg-orange-50 text-orange-600 rounded-xl disabled:opacity-50 disabled:cursor-not-allowed font-bold hover:bg-orange-100 transition-colors"
                    >
                      Next
                    </button>
                  </div>
                )}
              </div>
            )}
          </div>
        </main>
      </div>
    </div>
  );
};

export default StaffDashboard;
