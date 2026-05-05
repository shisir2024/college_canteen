import { useEffect, useState } from 'react';
import Navbar from '../components/layout/Navbar';
import Sidebar from '../components/layout/Sidebar';
import MenuCard from '../components/common/MenuCard';
import { useCart } from '../context/CartContext';
import api from '../utils/api';
import toast from 'react-hot-toast';
import Loader from '../components/common/Loader';
import { initializeMockData, getMenuItems } from '../utils/mockData';
import { Search } from 'lucide-react';

const Menu = () => {
  const [menu, setMenu] = useState([]);
  const [filteredMenu, setFilteredMenu] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('all');
  const { cart, addToCart, updateQuantity } = useCart();

  useEffect(() => {
    api.get('/menu').then(({ data }) => {
      setMenu(data);
      setFilteredMenu(data);
      setLoading(false);
    }).catch(() => {
      // fallback to mock data if backend is unavailable
      initializeMockData();
      const items = getMenuItems();
      setMenu(items);
      setFilteredMenu(items);
      setLoading(false);
    });
  }, []);

  useEffect(() => {
    let filtered = menu;
    
    if (category !== 'all') {
      filtered = filtered.filter(item => item.category === category);
    }
    
    if (search) {
      filtered = filtered.filter(item => 
        item.name.toLowerCase().includes(search.toLowerCase())
      );
    }
    
    setFilteredMenu(filtered);
  }, [search, category, menu]);

  const categories = [
    { value: 'all', label: 'All Items', icon: '🍽️' },
    { value: 'Breakfast', label: 'Breakfast', icon: '🌅' },
    { value: 'Main Course', label: 'Lunch', icon: '🍛' },
    { value: 'Non-Veg', label: 'Non-Veg', icon: '🍗' },
    { value: 'Snacks', label: 'Snacks', icon: '🍟' },
    { value: 'Rice & Noodles', label: 'Rice & Noodles', icon: '🍜' },
    { value: 'Beverages', label: 'Beverages', icon: '☕' },
    { value: 'Desserts', label: 'Desserts', icon: '🍰' },
    { value: 'Breads', label: 'Breads', icon: '🍞' }
  ];

  const handleAddToCart = (item) => {
    addToCart(item);
    toast.success(`${item.name} added to cart!`);
  };

  return (
    <div className="min-h-screen bg-canteen-light font-sans">
      <Navbar />
      <div className="flex">
        <Sidebar />
        <main className="flex-1 p-6 lg:p-10">
          <div className="max-w-7xl mx-auto animate-fade-in-up">
            <div className="mb-10 flex flex-col md:flex-row md:items-end justify-between gap-6">
              <div>
                <h1 className="text-4xl font-extrabold text-canteen-dark tracking-tight mb-2">Our Menu</h1>
                <p className="text-gray-500 font-medium">Discover our delicious offerings tailored for you.</p>
              </div>

              {/* Search Bar */}
              <div className="w-full md:w-96">
                <div className="relative group">
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                    <Search className="text-gray-400 group-focus-within:text-orange-500 transition-colors" size={20} />
                  </div>
                  <input
                    type="text"
                    placeholder="Search for your cravings..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    className="w-full pl-12 pr-4 py-3.5 border-2 border-transparent bg-white rounded-2xl shadow-sm focus:ring-4 focus:ring-orange-500/20 focus:border-orange-500 outline-none transition-all hover:border-orange-200 text-gray-800 placeholder-gray-400 font-medium"
                  />
                </div>
              </div>
            </div>

            {/* Category Tabs */}
            <div className="mb-10 overflow-x-auto pb-4 hide-scrollbar">
              <div className="flex gap-4">
                {categories.map(cat => (
                  <button
                    key={cat.value}
                    onClick={() => setCategory(cat.value)}
                    className={`flex items-center gap-3 px-6 py-3.5 rounded-2xl font-bold whitespace-nowrap transition-all duration-300 border ${
                      category === cat.value
                        ? 'bg-gradient-to-r from-orange-500 to-amber-500 text-white shadow-[0_8px_20px_rgba(249,115,22,0.3)] border-transparent transform scale-105'
                        : 'bg-white text-gray-600 border-gray-100 hover:bg-orange-50 hover:text-orange-600 hover:border-orange-200'
                    }`}
                  >
                    <span className="text-2xl drop-shadow-sm">{cat.icon}</span>
                    <span>{cat.label}</span>
                    <span className={`text-xs px-2.5 py-1 rounded-full font-extrabold ${
                      category === cat.value ? 'bg-white/20 text-white' : 'bg-gray-100 text-gray-500'
                    }`}>
                      {cat.value === 'all' 
                        ? menu.length 
                        : menu.filter(item => item.category === cat.value).length
                      }
                    </span>
                  </button>
                ))}
              </div>
            </div>

            {loading ? (
              <Loader />
            ) : filteredMenu.length === 0 ? (
              <div className="text-center py-20 bg-white rounded-3xl border border-dashed border-gray-200">
                <span className="text-6xl mb-4 block opacity-50">🔍</span>
                <p className="text-gray-500 text-xl font-bold">No items found matching your search</p>
                <button onClick={() => {setSearch(''); setCategory('all');}} className="mt-4 text-orange-600 font-bold hover:underline">Clear filters</button>
              </div>
            ) : (
              <>
                {/* Category Header */}
                {category !== 'all' && (
                  <div className="mb-8 flex items-center gap-4">
                    <div className="h-10 w-2 bg-gradient-to-b from-orange-500 to-amber-500 rounded-full"></div>
                    <h2 className="text-3xl font-extrabold text-gray-800 flex items-center gap-3">
                      <span className="text-4xl drop-shadow-sm">
                        {categories.find(c => c.value === category)?.icon}
                      </span>
                      {categories.find(c => c.value === category)?.label}
                      <span className="text-lg font-semibold text-gray-400 bg-gray-100 px-3 py-1 rounded-xl">
                        {filteredMenu.length} items
                      </span>
                    </h2>
                  </div>
                )}

                {/* Menu Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
                  {filteredMenu.map(item => (
                    <MenuCard
                      key={item._id}
                      item={item}
                      onAdd={handleAddToCart}
                      quantity={cart.find(c => c._id === item._id)?.quantity || 0}
                      onUpdateQuantity={updateQuantity}
                    />
                  ))}
                </div>
              </>
            )}
          </div>
        </main>
      </div>
    </div>
  );
};

export default Menu;
