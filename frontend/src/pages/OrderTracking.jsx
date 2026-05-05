import { useEffect, useState } from 'react';
import Navbar from '../components/layout/Navbar';
import Sidebar from '../components/layout/Sidebar';
import OrderStatusBadge from '../components/common/OrderStatusBadge';
import RealTimeTracker from '../components/common/RealTimeTracker';
import { useAuth } from '../context/AuthContext';
import api from '../utils/api';
import socket from '../utils/socket';
import toast from 'react-hot-toast';
import Loader from '../components/common/Loader';
import { Clock, CheckCircle, ChefHat, Package, MapPin } from 'lucide-react';

const OrderTracking = () => {
  const { user } = useAuth();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  const fetchOrders = async (pageNum = page) => {
    try {
      setLoading(true);
      const { data } = await api.get(`/orders/user?page=${pageNum}&limit=10`);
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

    socket.on('orderStatusUpdate', (updatedOrder) => {
      setOrders(prev => prev.map(o => o._id === updatedOrder._id ? updatedOrder : o));
      toast.success(`Order #${updatedOrder._id.slice(-6)} is now ${updatedOrder.status}`);
    });

    return () => socket.off('orderStatusUpdate');
  }, []);

  const handleCancel = async (orderId) => {
    try {
      const { data } = await api.patch(`/orders/${orderId}/cancel`);
      setOrders(prev => prev.map(o => o._id === orderId ? data : o));
      toast.success('Order cancelled');
    } catch (error) {
      toast.error(error.response?.data?.message || 'Cannot cancel order');
    }
  };

  const getEstimatedTime = (order) => {
    if (order.status === 'completed') return 'Completed';
    if (order.status === 'ready') return 'Ready for pickup!';
    if (order.status === 'preparing') {
      const elapsed = Math.floor((new Date() - new Date(order.updatedAt)) / 60000);
      const remaining = Math.max(0, 15 - elapsed);
      return `~${remaining} min remaining`;
    }
    return '~15 min estimated';
  };

  const getStatusSteps = (status) => {
    const steps = ['pending', 'preparing', 'ready', 'completed'];
    const currentIndex = steps.indexOf(status);
    return steps.map((step, index) => ({
      label: step,
      active: index <= currentIndex,
      completed: index < currentIndex
    }));
  };

  return (
    <div className="min-h-screen bg-canteen-light font-sans">
      <Navbar />
      <div className="flex">
        <Sidebar />
        <main className="flex-1 p-6 lg:p-10">
          <div className="max-w-4xl mx-auto animate-fade-in-up">
            <div className="mb-10">
              <h1 className="text-4xl font-extrabold text-canteen-dark tracking-tight">Track Your Orders</h1>
              <p className="text-gray-500 mt-2 font-medium">Keep an eye on your delicious meals.</p>
            </div>

            {loading ? (
              <Loader />
            ) : orders.length === 0 ? (
              <div className="text-center py-20 bg-white rounded-3xl border border-dashed border-gray-200">
                <div className="w-24 h-24 bg-gray-50 rounded-full flex items-center justify-center mx-auto mb-6">
                  <MapPin size={40} className="text-gray-300" />
                </div>
                <p className="text-gray-500 text-xl font-bold">No active orders found</p>
              </div>
            ) : (
              <div className="space-y-8">
                {orders.map(order => (
                  <div key={order._id} className="bg-white rounded-[2rem] p-6 md:p-8 shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
                    <div className="flex flex-col md:flex-row justify-between items-start mb-8 gap-4 border-b border-gray-50 pb-6">
                      <div>
                        <div className="flex items-center gap-3 mb-2">
                          <p className="text-lg font-black text-gray-800">Order #{order._id.slice(-6).toUpperCase()}</p>
                          <OrderStatusBadge status={order.status} />
                        </div>
                        <p className="text-sm text-gray-500 font-medium">{new Date(order.createdAt).toLocaleString()}</p>
                        {order.paymentMethod && (
                          <div className="mt-3">
                            <span className="text-xs bg-gray-100 text-gray-600 px-3 py-1.5 rounded-lg font-bold uppercase tracking-wider">
                              Paid via {order.paymentMethod}
                            </span>
                          </div>
                        )}
                      </div>
                      
                      {order.status === 'pending' && (
                        <button
                          onClick={() => handleCancel(order._id)}
                          className="px-6 py-2.5 bg-red-50 hover:bg-red-500 text-red-500 hover:text-white rounded-xl font-bold transition-all shadow-sm"
                        >
                          Cancel Order
                        </button>
                      )}
                    </div>

                    {order.status !== 'cancelled' && order.status !== 'completed' && (
                      <div className="mb-8 p-6 bg-gradient-to-r from-orange-50 to-amber-50 rounded-2xl border border-orange-100 relative overflow-hidden">
                        <div className="absolute right-0 top-0 w-32 h-32 bg-orange-200/50 rounded-full mix-blend-multiply filter blur-2xl -translate-y-1/2 translate-x-1/2 pointer-events-none"></div>
                        <div className="flex items-center justify-between mb-4 relative z-10">
                          <div className="flex items-center gap-3">
                            <div className="p-2 bg-orange-100 rounded-xl">
                              <Clock className="text-orange-600 animate-spin-slow" size={24} />
                            </div>
                            <span className="font-extrabold text-orange-900 text-lg">Live Tracking</span>
                          </div>
                          <span className="text-xl font-black text-orange-600 bg-white px-4 py-1.5 rounded-xl shadow-sm">{getEstimatedTime(order)}</span>
                        </div>
                        
                        <div className="bg-white/60 backdrop-blur-sm rounded-xl p-4 border border-white/50 relative z-10">
                          {order.status === 'preparing' && (
                            <div className="flex items-center gap-3 text-orange-800 font-medium">
                              <ChefHat size={20} className="text-orange-600" />
                              <span>Our chefs are preparing your delicious meal with care...</span>
                            </div>
                          )}
                          {order.status === 'ready' && (
                            <div className="flex items-center gap-3 text-emerald-700 font-bold">
                              <Package size={20} className="text-emerald-500 animate-bounce" />
                              <span>Your order is ready! Please collect it from the counter.</span>
                            </div>
                          )}
                          {order.status === 'pending' && (
                            <div className="flex items-center gap-3 text-amber-800 font-medium">
                              <Clock size={20} className="text-amber-600" />
                              <span>Waiting for staff confirmation...</span>
                            </div>
                          )}
                        </div>
                      </div>
                    )}

                    {order.status !== 'cancelled' && (
                      <div className="mb-8">
                        <RealTimeTracker order={order} />
                      </div>
                    )}

                    <div className="mb-8 bg-gray-50 rounded-2xl p-6 border border-gray-100">
                      <h3 className="font-bold text-gray-800 uppercase tracking-wider text-sm mb-4">Order Items</h3>
                      <div className="space-y-3">
                        {order.items.map((item, idx) => (
                          <div key={idx} className="flex justify-between items-center">
                            <div className="flex items-center gap-3">
                              <span className="w-8 h-8 bg-white rounded-lg flex items-center justify-center font-bold text-orange-600 shadow-sm border border-gray-100">{item.quantity}x</span>
                              <span className="font-semibold text-gray-700">{item.name}</span>
                            </div>
                            <span className="font-bold text-gray-900">₹{item.price * item.quantity}</span>
                          </div>
                        ))}
                      </div>
                      <div className="border-t border-gray-200 mt-5 pt-5 flex justify-between items-center">
                        <span className="font-bold text-gray-800">Total Amount</span>
                        <span className="text-2xl font-black text-canteen-dark">₹{order.totalAmount}</span>
                      </div>
                    </div>

                    {order.status !== 'cancelled' && (
                      <div className="flex items-center justify-between pt-4">
                        {getStatusSteps(order.status).map((step, idx) => (
                          <div key={step.label} className="flex items-center flex-1 last:flex-none">
                            <div className="flex flex-col items-center relative z-10">
                              <div className={`w-12 h-12 rounded-2xl flex items-center justify-center shadow-sm transition-all duration-500 ${
                                step.completed ? 'bg-gradient-to-br from-emerald-400 to-teal-500 text-white shadow-emerald-500/30' : 
                                step.active ? 'bg-gradient-to-br from-orange-500 to-amber-500 text-white shadow-orange-500/40 scale-110' : 
                                'bg-gray-100 text-gray-400'
                              }`}>
                                {step.completed ? (
                                  <CheckCircle size={24} />
                                ) : (
                                  <span className="font-black text-lg">{idx + 1}</span>
                                )}
                              </div>
                              <span className={`text-xs mt-3 font-bold uppercase tracking-wider absolute top-14 w-max ${
                                step.active ? 'text-gray-900' : 'text-gray-400'
                              }`}>{step.label}</span>
                            </div>
                            {idx < 3 && (
                              <div className="flex-1 h-1.5 mx-2 bg-gray-100 rounded-full overflow-hidden">
                                <div className={`h-full transition-all duration-1000 ${
                                  step.completed ? 'bg-emerald-400 w-full' : step.active ? 'bg-gradient-to-r from-orange-400 to-amber-400 w-1/2' : 'w-0'
                                }`} />
                              </div>
                            )}
                          </div>
                        ))}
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

export default OrderTracking;
