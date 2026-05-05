import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '../components/layout/Navbar';
import Sidebar from '../components/layout/Sidebar';
import CartItem from '../components/common/CartItem';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import api from '../utils/api';
import toast from 'react-hot-toast';
import { ShoppingCart, CreditCard, Wallet, Smartphone, Building2, ArrowRight } from 'lucide-react';

const Cart = () => {
  const { cart, updateQuantity, removeFromCart, clearCart, total } = useCart();
  const { user } = useAuth();
  const [loading, setLoading] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState('cash');
  const navigate = useNavigate();

  const paymentOptions = [
    { id: 'cash', name: 'Cash on Pickup', icon: Wallet, color: 'from-emerald-400 to-teal-500', shadow: 'shadow-emerald-500/30' },
    { id: 'upi', name: 'UPI Payment', icon: Smartphone, color: 'from-purple-500 to-indigo-500', shadow: 'shadow-indigo-500/30' },
    { id: 'card', name: 'Card Payment', icon: CreditCard, color: 'from-blue-500 to-cyan-500', shadow: 'shadow-blue-500/30' },
    { id: 'wallet', name: 'Digital Wallet', icon: Building2, color: 'from-orange-400 to-amber-500', shadow: 'shadow-orange-500/30' }
  ];

  const handleCheckout = async () => {
    if (cart.length === 0) return toast.error('Cart is empty');
    setLoading(true);
    try {
      await api.post('/orders', {
        items: cart.map(item => ({ menuItem: item._id, name: item.name, price: item.price, quantity: item.quantity })),
        totalAmount: total,
        paymentMethod,
        paymentStatus: paymentMethod === 'cash' ? 'pending' : 'paid'
      });
      toast.success(`Order placed! Payment: ${paymentOptions.find(p => p.id === paymentMethod)?.name}`);
      clearCart();
      navigate('/orders');
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to place order');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-canteen-light font-sans">
      <Navbar />
      <div className="flex">
        <Sidebar />
        <main className="flex-1 p-6 lg:p-10">
          <div className="max-w-5xl mx-auto animate-fade-in-up">
            <div className="mb-10">
              <h1 className="text-4xl font-extrabold text-canteen-dark tracking-tight">Your Cart</h1>
              <p className="text-gray-500 mt-2 font-medium">Review your items and proceed to checkout.</p>
            </div>

            {cart.length === 0 ? (
              <div className="text-center py-20 bg-white rounded-[2rem] border border-dashed border-gray-200 shadow-sm">
                <div className="w-32 h-32 bg-gray-50 rounded-full flex items-center justify-center mx-auto mb-6">
                  <ShoppingCart size={48} className="text-gray-300" />
                </div>
                <p className="text-gray-500 text-2xl font-bold mb-8">Your cart is feeling a bit light.</p>
                <button onClick={() => navigate('/menu')} className="btn-primary inline-flex items-center gap-3 py-4 px-8 text-lg shadow-[0_8px_25px_rgba(249,115,22,0.3)]">
                  Browse Menu <ArrowRight size={20} />
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
                <div className="lg:col-span-2 space-y-6">
                  <div className="bg-white rounded-[2rem] p-6 lg:p-8 shadow-sm border border-gray-100">
                    <h2 className="text-2xl font-bold text-gray-800 mb-6 flex items-center gap-3">
                      Order Items <span className="text-sm bg-orange-100 text-orange-600 px-3 py-1 rounded-full font-bold">{cart.length}</span>
                    </h2>
                    <div className="space-y-4">
                      {cart.map(item => (
                        <CartItem
                          key={item._id}
                          item={item}
                          onUpdateQuantity={updateQuantity}
                          onRemove={removeFromCart}
                        />
                      ))}
                    </div>
                  </div>
                </div>

                <div className="lg:col-span-1 space-y-6">
                  <div className="bg-white rounded-[2rem] p-6 lg:p-8 shadow-sm border border-gray-100 sticky top-24">
                    {/* Payment Method Selection */}
                    <h3 className="text-xl font-bold text-gray-800 mb-6 flex items-center gap-3">
                      <div className="p-2 bg-orange-50 rounded-xl">
                        <CreditCard className="text-orange-500" size={24} />
                      </div>
                      Payment Method
                    </h3>
                    
                    <div className="flex flex-col gap-3 mb-8">
                      {paymentOptions.map(option => {
                        const Icon = option.icon;
                        const isSelected = paymentMethod === option.id;
                        return (
                          <button
                            key={option.id}
                            onClick={() => setPaymentMethod(option.id)}
                            className={`p-4 rounded-2xl border-2 transition-all duration-300 text-left ${
                              isSelected
                                ? 'border-orange-500 bg-orange-50 shadow-md transform scale-[1.02]'
                                : 'border-gray-100 bg-white hover:border-orange-200 hover:bg-gray-50'
                            }`}
                          >
                            <div className="flex items-center gap-4">
                              <div className={`p-3 rounded-xl bg-gradient-to-br ${option.color} ${isSelected ? option.shadow : ''}`}>
                                <Icon className="text-white" size={20} />
                              </div>
                              <div className="flex-1">
                                <p className={`font-bold ${isSelected ? 'text-orange-900' : 'text-gray-700'}`}>{option.name}</p>
                                <p className={`text-xs font-medium ${isSelected ? 'text-orange-600' : 'text-gray-400'}`}>
                                  {option.id === 'cash' ? 'Pay at counter' : 'Pay now online'}
                                </p>
                              </div>
                              <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${isSelected ? 'border-orange-500' : 'border-gray-300'}`}>
                                {isSelected && <div className="w-2.5 h-2.5 bg-orange-500 rounded-full"></div>}
                              </div>
                            </div>
                          </button>
                        );
                      })}
                    </div>

                    {/* Order Summary */}
                    <div className="bg-gray-50 rounded-2xl p-6 border border-gray-100">
                      <h3 className="font-bold text-gray-800 mb-4 uppercase tracking-wider text-sm">Order Summary</h3>
                      <div className="space-y-3 mb-6">
                        <div className="flex justify-between items-center text-gray-600 font-medium">
                          <span>Subtotal</span>
                          <span className="font-bold text-gray-800">₹{total}</span>
                        </div>
                        <div className="flex justify-between items-center text-gray-600 font-medium">
                          <span>Tax & Fees</span>
                          <span className="font-bold text-green-600">Free</span>
                        </div>
                      </div>
                      
                      <div className="pt-4 border-t border-gray-200 flex justify-between items-end mb-8">
                        <span className="text-gray-800 font-bold">Total Amount</span>
                        <span className="text-4xl font-black text-canteen-dark tracking-tight">₹{total}</span>
                      </div>
                      
                      <button
                        onClick={handleCheckout}
                        disabled={loading}
                        className="w-full py-5 bg-gradient-to-r from-orange-500 to-amber-500 text-white rounded-2xl font-black text-lg shadow-[0_8px_25px_rgba(249,115,22,0.4)] hover:shadow-[0_12px_30px_rgba(249,115,22,0.6)] hover:-translate-y-1 active:translate-y-0 transition-all flex items-center justify-center gap-3 disabled:opacity-70 disabled:cursor-not-allowed disabled:hover:translate-y-0 disabled:hover:shadow-none"
                      >
                        {loading ? 'Processing...' : (
                          <>
                            {paymentMethod === 'cash' ? 'Place Order' : 'Pay & Order'} <ArrowRight size={20} />
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </main>
      </div>
    </div>
  );
};

export default Cart;
