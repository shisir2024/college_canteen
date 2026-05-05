import { useState } from 'react';
import { Plus, Minus, Star, Info } from 'lucide-react';
import { Link } from 'react-router-dom';
import ReviewModal from './ReviewModal';

const MenuCard = ({ item, onAdd, quantity = 0, onUpdateQuantity }) => {
  const [imgError, setImgError] = useState(false);
  const [showReviews, setShowReviews] = useState(false);

  return (
    <>
      <div className="group relative h-full flex">
        <div className="bg-white rounded-3xl p-4 shadow-sm border border-gray-100 hover:shadow-xl transition-all duration-300 flex flex-col flex-1 hover:-translate-y-1">
          {/* Food Image */}
          <Link to={`/menu/${item._id}`} className="aspect-square rounded-2xl mb-5 overflow-hidden relative block shadow-sm">
            {item.image && !imgError ? (
              <img
                src={item.image}
                alt={item.name}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                onError={() => setImgError(true)}
              />
            ) : (
              <div className="w-full h-full bg-gradient-to-br from-orange-200 to-amber-200 flex items-center justify-center">
                <span className="text-6xl group-hover:scale-125 transition-transform duration-500 drop-shadow-md">🍽️</span>
              </div>
            )}
            {/* Category Badge overlay */}
            <div className="absolute top-3 left-3 bg-white/90 backdrop-blur-sm text-canteen-dark text-xs font-bold uppercase tracking-wider px-3 py-1.5 rounded-full shadow-sm">
              {item.category}
            </div>
          </Link>

          <Link to={`/menu/${item._id}`} className="block hover:text-orange-600 transition-colors mb-1">
            <h3 className="font-extrabold text-xl text-gray-800 tracking-tight leading-tight">{item.name}</h3>
          </Link>
          <p className="text-sm text-gray-500 font-medium line-clamp-2 flex-1 mb-4">{item.description}</p>

          <div className="flex flex-col gap-4 mt-auto">
            <div className="flex items-center justify-between">
              {/* Rating */}
              <div 
                className="flex items-center gap-1.5 cursor-pointer hover:bg-gray-50 px-2 py-1 -ml-2 rounded-lg transition-colors"
                onClick={() => setShowReviews(true)}
              >
                <Star className="text-yellow-500 fill-yellow-500" size={16} />
                <span className="text-sm font-bold text-gray-700">{item.rating?.toFixed(1) || 0}</span>
                <span className="text-xs text-gray-400 font-medium">({item.reviews || 0})</span>
              </div>
              
              {/* Price */}
              <p className="text-2xl font-black text-gray-900">
                ₹{item.price}
              </p>
            </div>

            {/* Add to Cart Button */}
            {!item.availability ? (
              <button disabled className="w-full py-3 bg-gray-100 text-gray-400 rounded-xl cursor-not-allowed font-bold">
                Unavailable
              </button>
            ) : quantity > 0 ? (
              <div className="flex items-center justify-between bg-orange-50 border border-orange-200 rounded-xl p-1.5 shadow-inner">
                <button onClick={() => onUpdateQuantity(item._id, quantity - 1)} className="p-2 bg-white hover:bg-orange-500 hover:text-white text-orange-600 rounded-lg transition-all shadow-sm">
                  <Minus size={18} className="font-bold" />
                </button>
                <span className="font-black text-orange-600 text-lg px-4">{quantity}</span>
                <button onClick={() => onUpdateQuantity(item._id, quantity + 1)} className="p-2 bg-orange-500 hover:bg-orange-600 text-white rounded-lg transition-all shadow-sm">
                  <Plus size={18} className="font-bold" />
                </button>
              </div>
            ) : (
              <button onClick={() => onAdd(item)} className="btn-primary w-full py-3 shadow-[0_4px_14px_0_rgba(249,115,22,0.2)]">
                Add to Cart
              </button>
            )}
          </div>
        </div>
      </div>
      {showReviews && <ReviewModal item={item} onClose={() => setShowReviews(false)} />}
    </>
  );
};

export default MenuCard;
