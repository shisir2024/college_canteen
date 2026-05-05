import { useEffect, useState } from 'react';
import Navbar from '../components/layout/Navbar';
import Sidebar from '../components/layout/Sidebar';
import api from '../utils/api';
import toast from 'react-hot-toast';
import { Plus, Edit, Trash2, ImageIcon, X } from 'lucide-react';
import Loader from '../components/common/Loader';

const ManageMenu = () => {
  const [menu, setMenu] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editItem, setEditItem] = useState(null);
  const [formData, setFormData] = useState({ name: '', price: '', category: '', availability: true, description: '', image: '' });

  const fetchMenu = async () => {
    try {
      const { data } = await api.get('/menu');
      setMenu(data);
    } catch {
      toast.error('Failed to load menu');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchMenu(); }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editItem) {
        await api.put(`/menu/${editItem._id}`, formData);
        toast.success('Item updated');
      } else {
        await api.post('/menu', formData);
        toast.success('Item added');
      }
      fetchMenu();
      resetForm();
    } catch (error) {
      toast.error(error.response?.data?.message || 'Operation failed');
    }
  };

  const handleDelete = async (id) => {
    if (!confirm('Delete this item?')) return;
    try {
      await api.delete(`/menu/${id}`);
      toast.success('Item deleted');
      setMenu(prev => prev.filter(i => i._id !== id));
    } catch {
      toast.error('Failed to delete');
    }
  };

  const handleEdit = (item) => {
    setEditItem(item);
    setFormData({ name: item.name, price: item.price, category: item.category, availability: item.availability, description: item.description || '', image: item.image || '' });
    setShowModal(true);
  };

  const resetForm = () => {
    setFormData({ name: '', price: '', category: '', availability: true, description: '', image: '' });
    setEditItem(null);
    setShowModal(false);
  };

  const categories = ['Breakfast', 'Main Course', 'Snacks', 'Rice & Noodles', 'Beverages', 'Desserts', 'Breads', 'Non-Veg'];

  return (
    <div className="min-h-screen bg-canteen-light font-sans">
      <Navbar />
      <div className="flex">
        <Sidebar />
        <main className="flex-1 p-6 lg:p-10">
          <div className="max-w-7xl mx-auto animate-fade-in-up">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
              <div>
                <h1 className="text-4xl font-extrabold text-canteen-dark tracking-tight">Manage Menu</h1>
                <p className="text-gray-500 mt-2 font-medium">Add, edit, or remove menu items.</p>
              </div>
              <button onClick={() => setShowModal(true)} className="btn-primary flex items-center justify-center gap-2 py-3 px-6 shadow-[0_8px_20px_rgba(249,115,22,0.3)] hover:shadow-[0_10px_25px_rgba(249,115,22,0.4)] hover:-translate-y-1 transition-all">
                <Plus size={20} /> Add New Item
              </button>
            </div>

            {loading ? <Loader /> : (
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-8">
                {menu.map(item => (
                  <div key={item._id} className="bg-white rounded-3xl p-4 shadow-sm border border-gray-100 hover:shadow-xl transition-all duration-300 hover:-translate-y-1 flex flex-col group">
                    {/* Image */}
                    <div className="relative mb-4">
                      {item.image ? (
                        <img
                          src={item.image}
                          alt={item.name}
                          className="w-full h-48 object-cover rounded-2xl"
                          onError={e => { e.target.onerror = null; e.target.style.display = 'none'; e.target.nextSibling.style.display = 'flex'; }}
                        />
                      ) : null}
                      <div
                        className="w-full h-48 rounded-2xl bg-gradient-to-br from-orange-100 to-amber-100 items-center justify-center"
                        style={{ display: item.image ? 'none' : 'flex' }}
                      >
                        <ImageIcon size={48} className="text-orange-300 group-hover:scale-110 transition-transform duration-300" />
                      </div>
                      <div className="absolute top-3 right-3">
                        <span className={`px-3 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider shadow-sm ${item.availability ? 'bg-emerald-500 text-white' : 'bg-red-500 text-white'}`}>
                          {item.availability ? 'Available' : 'Sold Out'}
                        </span>
                      </div>
                    </div>

                    <div className="flex-1 flex flex-col px-2">
                      <div className="mb-4">
                        <span className="text-xs font-bold uppercase tracking-wider text-orange-600 bg-orange-50 px-2 py-1 rounded-lg mb-2 inline-block">{item.category}</span>
                        <h3 className="font-extrabold text-xl text-gray-800 leading-tight">{item.name}</h3>
                      </div>
                      
                      <div className="mt-auto">
                        <p className="text-2xl font-black text-canteen-dark mb-4">₹{item.price}</p>
                        <div className="flex gap-3">
                          <button onClick={() => handleEdit(item)} className="flex-1 py-2.5 bg-gray-50 hover:bg-orange-50 text-gray-700 hover:text-orange-600 rounded-xl font-bold flex items-center justify-center gap-2 transition-colors border border-gray-100">
                            <Edit size={18} /> Edit
                          </button>
                          <button onClick={() => handleDelete(item._id)} className="w-12 h-12 flex items-center justify-center bg-red-50 hover:bg-red-500 text-red-500 hover:text-white rounded-xl transition-colors shrink-0 shadow-sm">
                            <Trash2 size={20} />
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </main>
      </div>

      {showModal && (
        <div className="fixed inset-0 bg-gray-900/40 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-[2rem] p-8 w-full max-w-lg max-h-[90vh] overflow-y-auto shadow-2xl animate-fade-in-up">
            <div className="flex justify-between items-center mb-8">
              <h2 className="text-3xl font-extrabold text-gray-800">{editItem ? 'Edit Item' : 'Add New Item'}</h2>
              <button onClick={resetForm} className="p-2 bg-gray-50 hover:bg-gray-100 rounded-full transition-colors">
                <X size={24} className="text-gray-500" />
              </button>
            </div>
            
            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2 uppercase tracking-wider">Name</label>
                <input type="text" value={formData.name} onChange={e => setFormData({ ...formData, name: e.target.value })} className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 outline-none transition-all font-medium" required placeholder="Item Name" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2 uppercase tracking-wider">Price (₹)</label>
                  <input type="number" value={formData.price} onChange={e => setFormData({ ...formData, price: e.target.value })} className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 outline-none transition-all font-medium" required placeholder="0.00" />
                </div>
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2 uppercase tracking-wider">Category</label>
                  <select value={formData.category} onChange={e => setFormData({ ...formData, category: e.target.value })} className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 outline-none transition-all font-medium" required>
                    <option value="">Select category</option>
                    {categories.map(c => <option key={c} value={c}>{c}</option>)}
                  </select>
                </div>
              </div>
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2 uppercase tracking-wider">Description</label>
                <textarea rows="2" value={formData.description} onChange={e => setFormData({ ...formData, description: e.target.value })} className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 outline-none transition-all font-medium resize-none" placeholder="Brief description of the item..." />
              </div>
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2 uppercase tracking-wider">Image URL</label>
                <input
                  type="url"
                  value={formData.image}
                  onChange={e => setFormData({ ...formData, image: e.target.value })}
                  className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 outline-none transition-all font-medium"
                  placeholder="https://images.unsplash.com/..."
                />
                {/* Live Image Preview */}
                {formData.image && (
                  <div className="mt-4 rounded-xl overflow-hidden border border-gray-100 shadow-sm relative group">
                    <img
                      src={formData.image}
                      alt="Preview"
                      className="w-full h-40 object-cover group-hover:scale-105 transition-transform duration-500"
                      onError={e => { e.target.style.display = 'none'; }}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent flex items-end p-3">
                       <span className="text-white text-xs font-bold uppercase">Image Preview</span>
                    </div>
                  </div>
                )}
              </div>
              
              <div className="pt-2 pb-4">
                <label className="flex items-center gap-3 cursor-pointer p-4 bg-gray-50 border border-gray-200 rounded-xl hover:border-orange-300 transition-colors">
                  <div className="relative flex items-center">
                    <input type="checkbox" checked={formData.availability} onChange={e => setFormData({ ...formData, availability: e.target.checked })} className="sr-only peer" />
                    <div className="w-11 h-6 bg-gray-300 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-orange-500"></div>
                  </div>
                  <span className="text-base font-bold text-gray-700">Item is Available</span>
                </label>
              </div>

              <div className="flex gap-4 pt-4 border-t border-gray-100">
                <button type="button" onClick={resetForm} className="flex-1 py-4 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-xl font-bold transition-colors">Cancel</button>
                <button type="submit" className="flex-1 py-4 bg-gradient-to-r from-orange-500 to-amber-500 text-white rounded-xl font-bold shadow-[0_4px_14px_0_rgba(249,115,22,0.39)] hover:shadow-[0_6px_20px_rgba(249,115,22,0.23)] hover:-translate-y-0.5 transition-all">{editItem ? 'Save Changes' : 'Add Item'}</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default ManageMenu;
