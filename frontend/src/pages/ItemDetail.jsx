import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import Navbar from '../components/layout/Navbar';
import Sidebar from '../components/layout/Sidebar';
import api from '../utils/api';
import toast from 'react-hot-toast';
import Loader from '../components/common/Loader';
import { useCart } from '../context/CartContext';
import MenuCard from '../components/common/MenuCard';
import { ChevronLeft, ShoppingCart, Star, Clock, Info, ArrowLeft } from 'lucide-react';

const ItemDetail = () => {
  const { id } = useParams();
  const [item, setItem] = useState(null);
  const [loading, setLoading] = useState(true);
  const [suggestedItems, setSuggestedItems] = useState([]);
  const { cart, addToCart, updateQuantity } = useCart();

  useEffect(() => {
    const fetchItemAndSuggestions = async () => {
      setLoading(true);
      try {
        const { data: itemData } = await api.get(`/menu/${id}`);
        setItem(itemData);

        const { data: menuData } = await api.get('/menu');
        const filteredSuggestions = menuData.filter(
          (m) => m.category === itemData.category && m._id !== itemData._id
        );
        setSuggestedItems(filteredSuggestions);
      } catch (error) {
        toast.error('Failed to load item details');
      } finally {
        setLoading(false);
      }
    };

    fetchItemAndSuggestions();
    window.scrollTo(0, 0);
  }, [id]);

  const handleAddToCart = () => {
    addToCart(item);
    toast.success(`${item.name} added to cart!`);
  };

  if (loading) return (
    <div className="min-h-screen bg-canteen-light font-sans">
      <Navbar />
      <div className="flex">
        <Sidebar />
        <main className="flex-1 p-8 flex items-center justify-center">
          <Loader />
        </main>
      </div>
    </div>
  );

  if (!item) return (
    <div className="min-h-screen bg-canteen-light font-sans">
      <Navbar />
      <div className="flex">
        <Sidebar />
        <main className="flex-1 p-8 text-center mt-20">
          <span className="text-8xl mb-6 block opacity-50">🍽️</span>
          <p className="text-2xl text-gray-600 font-bold mb-6">Oops! This dish flew away.</p>
          <Link to="/menu" className="btn-primary inline-flex items-center gap-2">
            <ArrowLeft size={20} /> Back to Menu
          </Link>
        </main>
      </div>
    </div>
  );

  const cartItem = cart.find(c => c._id === item._id);
  const quantity = cartItem?.quantity || 0;

  return (
    <div className="min-h-screen bg-canteen-light font-sans">
      <Navbar />
      <div className="flex">
        <Sidebar />
        <main className="flex-1 lg:p-10 p-6">
          <div className="max-w-6xl mx-auto animate-fade-in-up">
            {/* Breadcrumbs */}
            <div className="mb-8">
              <Link to="/menu" className="group inline-flex items-center gap-2 text-gray-500 font-bold hover:text-orange-600 transition-colors bg-white hover:bg-orange-50 border border-gray-200 px-5 py-2.5 rounded-xl shadow-sm">
                <ArrowLeft size={18} className="group-hover:-translate-x-1 transition-transform" />
                Back to Menu
              </Link>
            </div>

            {/* Main Content Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 mb-20 bg-white p-8 lg:p-12 rounded-[2.5rem] shadow-sm border border-gray-100">
              {/* Image Section */}
              <div className="relative aspect-square rounded-[2rem] overflow-hidden shadow-2xl shadow-gray-200/50 bg-gradient-to-br from-orange-100 to-amber-100">
                {item.image ? (
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-full object-cover hover:scale-110 transition-transform duration-700"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center">
                    <span className="text-9xl drop-shadow-xl hover:scale-110 transition-transform duration-500">🍽️</span>
                  </div>
                )}
                {!item.availability && (
                  <div className="absolute inset-0 bg-white/60 backdrop-blur-md flex items-center justify-center">
                    <span className="text-gray-900 text-3xl font-black px-8 py-4 border-4 border-gray-900 rounded-2xl rotate-[-15deg] shadow-xl">
                      SOLD OUT
                    </span>
                  </div>
                )}
              </div>

              {/* Details Section */}
              <div className="flex flex-col justify-center">
                <div className="mb-4">
                  <span className="text-sm font-bold uppercase tracking-widest text-white px-5 py-2 bg-gradient-to-r from-orange-500 to-amber-500 rounded-full shadow-md shadow-orange-500/20">
                    {item.category}
                  </span>
                </div>
                <h1 className="text-4xl lg:text-6xl font-black text-canteen-dark mb-6 leading-tight tracking-tight">{item.name}</h1>
                
                <div className="flex items-center gap-6 mb-10">
                  <div className="flex items-center gap-2 bg-yellow-50 px-4 py-2.5 rounded-2xl border border-yellow-200 shadow-inner">
                    <Star className="text-yellow-500 fill-yellow-500" size={24} />
                    <span className="text-2xl font-black text-yellow-700">{item.rating?.toFixed(1) || 0}</span>
                  </div>
                  <span className="text-gray-500 font-bold text-lg">
                    {item.reviews || 0} reviews
                  </span>
                </div>

                <div className="mb-12 p-8 bg-gray-50 rounded-[2rem] border border-gray-100 shadow-inner relative overflow-hidden">
                  <div className="absolute -right-4 -top-4 w-24 h-24 bg-white/50 rounded-full blur-xl pointer-events-none"></div>
                  <h3 className="text-gray-400 font-extrabold uppercase tracking-widest text-xs mb-3 flex items-center gap-2">
                    <Info size={16} />
                    Description
                  </h3>
                  <p className="text-lg lg:text-xl text-gray-600 leading-relaxed font-medium">
                    {item.description || "Our classic and delicious kitchen specialty. Made fresh with premium ingredients from the campus gardens daily."}
                  </p>
                </div>

                <div className="mt-auto">
                  <div className="flex items-center justify-between mb-8 bg-white border border-gray-100 shadow-sm p-6 rounded-3xl">
                    <div>
                      <p className="text-gray-400 font-extrabold uppercase tracking-widest text-xs mb-1">Price</p>
                      <p className="text-5xl font-black text-canteen-dark tracking-tight">₹{item.price}</p>
                    </div>
                    {item.availability && (
                      <div className="flex items-center gap-2 text-sm font-bold text-emerald-600 bg-emerald-50 px-5 py-3 rounded-2xl border border-emerald-100">
                        <Clock size={20} className="animate-pulse" />
                        Ready in 15 mins
                      </div>
                    )}
                  </div>

                  {item.availability ? (
                    quantity > 0 ? (
                      <div className="flex flex-col sm:flex-row items-center gap-4">
                        <div className="flex items-center justify-between bg-orange-50 rounded-2xl p-2 border border-orange-200 flex-1 w-full shadow-inner">
                          <button 
                            onClick={() => updateQuantity(item._id, quantity - 1)}
                            className="w-14 h-14 flex items-center justify-center bg-white text-orange-600 rounded-xl shadow-sm hover:bg-orange-500 hover:text-white transition-all text-2xl font-bold"
                          >
                            -
                          </button>
                          <span className="text-3xl font-black text-orange-600 w-16 text-center">{quantity}</span>
                          <button 
                            onClick={() => updateQuantity(item._id, quantity + 1)}
                            className="w-14 h-14 flex items-center justify-center bg-orange-500 text-white rounded-xl shadow-md hover:bg-orange-600 transition-all text-2xl font-bold"
                          >
                            +
                          </button>
                        </div>
                        <Link to="/cart" className="w-full sm:w-auto flex items-center justify-center gap-3 px-10 py-5 bg-canteen-dark text-white rounded-2xl font-bold hover:bg-black transition-all shadow-xl hover:shadow-2xl hover:-translate-y-1 active:translate-y-0 text-lg">
                          <ShoppingCart size={24} />
                          Checkout
                        </Link>
                      </div>
                    ) : (
                      <button 
                        onClick={handleAddToCart}
                        className="w-full py-5 bg-gradient-to-r from-orange-500 to-amber-500 text-white rounded-2xl font-black text-xl shadow-[0_8px_25px_rgba(249,115,22,0.4)] hover:shadow-[0_12px_30px_rgba(249,115,22,0.6)] hover:-translate-y-1 active:translate-y-0 transition-all flex items-center justify-center gap-4 group"
                      >
                        <ShoppingCart size={28} className="group-hover:scale-110 transition-transform" />
                        ADD TO BAG
                      </button>
                    )
                  ) : (
                    <button disabled className="w-full py-5 bg-gray-100 text-gray-400 border border-gray-200 rounded-2xl font-black text-xl cursor-not-allowed">
                      PRODUCT UNAVAILABLE
                    </button>
                  )}
                </div>
              </div>
            </div>

            {/* Suggestions Section */}
            {suggestedItems.length > 0 && (
              <div className="mb-10">
                <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
                  <div>
                    <h2 className="text-3xl lg:text-4xl font-black text-canteen-dark mb-2 tracking-tight">You Might Also Like</h2>
                    <p className="text-gray-500 font-medium text-lg">Delicious pairings from our "{item.category}" collection</p>
                  </div>
                  <Link to="/menu" className="text-orange-600 font-bold hover:text-orange-700 hover:underline bg-orange-50 px-5 py-2.5 rounded-xl border border-orange-100 inline-block w-fit">
                    View All Items →
                  </Link>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                  {suggestedItems.slice(0, 4).map(suggested => (
                    <MenuCard
                      key={suggested._id}
                      item={suggested}
                      onAdd={addToCart}
                      quantity={cart.find(c => c._id === suggested._id)?.quantity || 0}
                      onUpdateQuantity={updateQuantity}
                    />
                  ))}
                </div>
              </div>
            )}
          </div>
        </main>
      </div>
    </div>
  );
};

export default ItemDetail;
