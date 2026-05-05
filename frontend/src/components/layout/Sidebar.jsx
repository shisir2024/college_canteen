import { Link, useLocation } from 'react-router-dom';
import { Home, ShoppingBag, Clock, Users, Settings, BarChart3, UtensilsCrossed, ChevronRight } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

const Sidebar = () => {
  const { user } = useAuth();
  const location = useLocation();

  const studentLinks = [
    { to: '/dashboard', icon: Home, label: 'Dashboard' },
    { to: '/menu', icon: UtensilsCrossed, label: 'Menu' },
    { to: '/orders', icon: ShoppingBag, label: 'My Orders' },
    { to: '/track', icon: Clock, label: 'Track Order' }
  ];

  const staffLinks = [
    { to: '/staff', icon: Home, label: 'Dashboard' },
    { to: '/staff/orders', icon: ShoppingBag, label: 'All Orders' }
  ];

  const adminLinks = [
    { to: '/admin', icon: Home, label: 'Dashboard' },
    { to: '/admin/menu', icon: UtensilsCrossed, label: 'Manage Menu' },
    { to: '/admin/users', icon: Users, label: 'Manage Users' },
    { to: '/admin/reports', icon: BarChart3, label: 'Reports' }
  ];

  const links = user?.role === 'admin' ? adminLinks : user?.role === 'staff' ? staffLinks : studentLinks;

  return (
    <aside className="w-72 bg-white/80 backdrop-blur-md border-r border-gray-100 min-h-[calc(100vh-5rem)] p-6 hidden lg:block sticky top-20 z-40">
      <div className="mb-6 px-4">
        <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wider">Navigation</h3>
      </div>
      <nav className="space-y-3">
        {links.map(({ to, icon: Icon, label }) => {
          const isActive = location.pathname === to;
          return (
            <Link
              key={to}
              to={to}
              className={`flex items-center justify-between px-4 py-3.5 rounded-2xl transition-all duration-300 group ${
                isActive
                  ? 'bg-gradient-to-r from-orange-500 to-amber-500 text-white shadow-lg shadow-orange-500/30 font-bold transform scale-[1.02]'
                  : 'text-gray-600 hover:bg-orange-50 hover:text-orange-600 font-semibold'
              }`}
            >
              <div className="flex items-center gap-4">
                <Icon size={22} className={isActive ? 'text-white' : 'text-gray-400 group-hover:text-orange-500 transition-colors'} />
                <span>{label}</span>
              </div>
              {isActive && <ChevronRight size={18} className="text-white/80" />}
            </Link>
          );
        })}
      </nav>

      {/* Promotional/Help block at the bottom */}
      <div className="mt-12 bg-orange-50 rounded-2xl p-5 border border-orange-100">
        <div className="bg-white w-10 h-10 rounded-full flex items-center justify-center shadow-sm mb-3 text-orange-500">
          <UtensilsCrossed size={20} />
        </div>
        <h4 className="font-bold text-gray-800 mb-1">Craving something?</h4>
        <p className="text-sm text-gray-600 mb-3">Check out today's special offers in the menu!</p>
        {user?.role === 'student' && (
          <Link to="/menu" className="text-orange-600 text-sm font-bold hover:underline flex items-center gap-1">
            Browse Menu <ChevronRight size={14} />
          </Link>
        )}
      </div>
    </aside>
  );
};

export default Sidebar;
