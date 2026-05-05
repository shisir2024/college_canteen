import { Plus, Minus, Trash2 } from 'lucide-react';

const CartItem = ({ item, onUpdateQuantity, onRemove }) => {
  return (
    <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 p-5 bg-white rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow group">
      <div className="w-20 h-20 bg-gradient-to-br from-orange-100 to-amber-100 rounded-xl flex items-center justify-center shrink-0 border border-orange-50">
        <span className="text-3xl group-hover:scale-110 transition-transform">🍽️</span>
      </div>
      
      <div className="flex-1 w-full">
        <h4 className="font-extrabold text-lg text-gray-800 mb-1">{item.name}</h4>
        <p className="text-sm font-semibold text-gray-400">₹{item.price} each</p>
      </div>
      
      <div className="flex items-center justify-between w-full sm:w-auto gap-6 mt-4 sm:mt-0">
        <div className="flex items-center bg-gray-50 rounded-xl p-1 border border-gray-200">
          <button onClick={() => onUpdateQuantity(item._id, item.quantity - 1)} className="p-2 hover:bg-white hover:text-orange-600 rounded-lg transition-all hover:shadow-sm">
            <Minus size={18} className="font-bold" />
          </button>
          <span className="font-bold text-gray-800 w-10 text-center">{item.quantity}</span>
          <button onClick={() => onUpdateQuantity(item._id, item.quantity + 1)} className="p-2 bg-white text-orange-600 shadow-sm rounded-lg hover:bg-orange-50 transition-all">
            <Plus size={18} className="font-bold" />
          </button>
        </div>
        
        <div className="flex items-center gap-4">
          <div className="font-black text-xl text-gray-900 w-24 text-right">₹{item.price * item.quantity}</div>
          
          <button onClick={() => onRemove(item._id)} className="p-2.5 bg-red-50 hover:bg-red-500 text-red-500 hover:text-white rounded-xl transition-colors shadow-sm">
            <Trash2 size={20} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default CartItem;
