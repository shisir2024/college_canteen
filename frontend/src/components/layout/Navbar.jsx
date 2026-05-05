import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useCart } from '../../context/CartContext';
import { ShoppingCart, LogOut, User, Sparkles, Bell } from 'lucide-react';
import api from '../../utils/api';
import socket from '../../utils/socket';

const Navbar = () => {
  const { user, logout } = useAuth();
  const { cart } = useCart();
  const navigate = useNavigate();
  const [notifications, setNotifications] = useState([]);
  const [showDropdown, setShowDropdown] = useState(false);

  useEffect(() => {
    if (user) {
      fetchNotifications();
      
      const handleOrderUpdate = (order) => {
        // If it's the current user's order or we are just refreshing notifications aggressively
        if (order.userId === user._id || order.userId?._id === user._id) {
          fetchNotifications();
        }
      };

      socket.on('orderStatusUpdate', handleOrderUpdate);

      return () => {
        socket.off('orderStatusUpdate', handleOrderUpdate);
      };
    }
  }, [user]);

  const fetchNotifications = async () => {
    try {
      const { data } = await api.get('/notifications');
      setNotifications(data);
    } catch (error) {
      console.error('Failed to fetch notifications');
    }
  };

  const markAsRead = async (id) => {
    try {
      await api.patch(`/notifications/${id}/read`);
      setNotifications(notifications.map(n => n._id === id ? { ...n, isRead: true } : n));
    } catch (error) {
      console.error('Error marking as read');
    }
  };

  const unreadCount = notifications.filter(n => !n.isRead).length;

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav className="glass-nav border-b border-gray-200/50 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <Link to={user?.role === 'admin' ? '/admin' : user?.role === 'staff' ? '/staff' : '/dashboard'} className="flex items-center gap-3 group">
            <div className="bg-gradient-to-br from-orange-500 to-amber-500 p-2.5 rounded-xl group-hover:scale-110 transition-transform shadow-lg shadow-orange-500/30">
              <span className="text-2xl text-white">🍽️</span>
            </div>
            <div>
              <span className="text-2xl font-extrabold text-canteen-dark flex items-center gap-2 tracking-tight">
                College Canteen
                <Sparkles size={20} className="text-orange-500" />
              </span>
            </div>
          </Link>

          <div className="flex items-center gap-4 sm:gap-6">
            {/* Notification Bell */}
            <div className="relative group">
              <button 
                onClick={() => setShowDropdown(!showDropdown)}
                className="p-2.5 rounded-xl bg-gray-50 hover:bg-gray-100 text-gray-600 hover:text-orange-600 transition-all focus:outline-none relative"
              >
                <Bell size={22} />
                {unreadCount > 0 && (
                  <span className="absolute -top-1 -right-1 bg-red-500 text-white text-[10px] w-5 h-5 rounded-full flex items-center justify-center font-bold shadow-md animate-pulse">
                    {unreadCount}
                  </span>
                )}
              </button>

              {/* Dropdown Menu */}
              {showDropdown && (
                <div className="absolute right-0 mt-3 w-80 bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden z-50 transform origin-top-right transition-all">
                  <div className="p-4 border-b border-gray-100 bg-gray-50 flex justify-between items-center">
                    <h3 className="font-bold text-gray-800">Notifications</h3>
                    <span className="text-xs bg-orange-100 text-orange-600 px-2.5 py-1 rounded-full font-bold">
                      {unreadCount} new
                    </span>
                  </div>
                  <div className="max-h-80 overflow-y-auto">
                    {notifications.length === 0 ? (
                      <div className="p-8 text-center text-gray-500">
                        <Bell className="mx-auto text-gray-300 mb-2" size={32} />
                        <p className="text-sm font-medium">You're all caught up!</p>
                      </div>
                    ) : (
                      notifications.map(notification => (
                        <div 
                          key={notification._id}
                          onClick={() => !notification.isRead && markAsRead(notification._id)}
                          className={`p-4 border-b border-gray-50 cursor-pointer transition-colors hover:bg-gray-50 ${
                            notification.isRead ? 'opacity-60' : 'bg-orange-50/30'
                          }`}
                        >
                          <p className="text-sm text-gray-800 font-medium leading-relaxed">{notification.message}</p>
                          <span className="text-xs text-gray-400 mt-2 block font-medium">
                            {new Date(notification.createdAt).toLocaleString()}
                          </span>
                        </div>
                      ))
                    )}
                  </div>
                </div>
              )}
            </div>

            {user?.role === 'student' && (
              <Link to="/cart" className="relative group">
                <div className="p-2.5 rounded-xl bg-gray-50 hover:bg-orange-50 text-gray-600 hover:text-orange-600 transition-all">
                  <ShoppingCart size={22} />
                  {cart.length > 0 && (
                    <span className="absolute -top-1 -right-1 bg-orange-500 text-white text-[10px] w-5 h-5 rounded-full flex items-center justify-center font-bold shadow-md animate-pulse">
                      {cart.length}
                    </span>
                  )}
                </div>
              </Link>
            )}
            
            <div className="h-8 w-px bg-gray-200 hidden sm:block"></div>

            <div className="flex items-center gap-3 bg-gray-50 px-3 py-2 rounded-xl border border-gray-100">
              <div className="bg-orange-100 p-1.5 rounded-lg text-orange-600">
                <User size={18} />
              </div>
              <div className="hidden sm:block">
                <span className="font-bold text-gray-800 text-sm block leading-none">{user?.name}</span>
                <span className="text-[10px] text-gray-500 font-bold uppercase tracking-wider block mt-1">
                  {user?.role}
                </span>
              </div>
            </div>

            <button 
              onClick={handleLogout} 
              className="p-2.5 rounded-xl bg-red-50 hover:bg-red-100 text-red-600 transition-colors focus:outline-none"
              title="Logout"
            >
              <LogOut size={22} />
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
