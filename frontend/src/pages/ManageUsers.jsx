import { useEffect, useState } from 'react';
import Navbar from '../components/layout/Navbar';
import Sidebar from '../components/layout/Sidebar';
import api from '../utils/api';
import toast from 'react-hot-toast';
import Loader from '../components/common/Loader';
import { Trash2, Users } from 'lucide-react';

const ManageUsers = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get('/admin/users').then(({ data }) => {
      setUsers(data);
      setLoading(false);
    }).catch(() => {
      toast.error('Failed to load users');
      setLoading(false);
    });
  }, []);

  const handleDelete = async (id) => {
    if (!confirm('Delete this user?')) return;
    try {
      await api.delete(`/admin/users/${id}`);
      setUsers(prev => prev.filter(u => u._id !== id));
      toast.success('User deleted');
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to delete user');
    }
  };

  const roleStyles = {
    student: 'bg-blue-50 text-blue-600 border border-blue-200',
    staff: 'bg-emerald-50 text-emerald-600 border border-emerald-200',
    admin: 'bg-purple-50 text-purple-600 border border-purple-200'
  };

  return (
    <div className="min-h-screen bg-canteen-light font-sans">
      <Navbar />
      <div className="flex">
        <Sidebar />
        <main className="flex-1 p-6 lg:p-10">
          <div className="max-w-7xl mx-auto animate-fade-in-up">
            <div className="mb-10">
              <h1 className="text-4xl font-extrabold text-canteen-dark tracking-tight">Manage Users</h1>
              <p className="text-gray-500 mt-2 font-medium">View and manage system users and their roles.</p>
            </div>

            {loading ? <Loader /> : (
              <div className="bg-white rounded-[2rem] shadow-sm border border-gray-100 overflow-hidden">
                <div className="p-6 md:p-8 border-b border-gray-100 flex items-center justify-between bg-gray-50/50">
                  <div className="flex items-center gap-3">
                    <div className="p-3 bg-orange-100 rounded-xl text-orange-600">
                      <Users size={24} />
                    </div>
                    <div>
                      <h2 className="text-xl font-bold text-gray-800">All Users</h2>
                      <p className="text-sm text-gray-500 font-medium">Total {users.length} users registered</p>
                    </div>
                  </div>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b border-gray-100 bg-gray-50">
                        <th className="text-left py-5 px-8 font-bold text-gray-500 uppercase tracking-wider text-xs">Name</th>
                        <th className="text-left py-5 px-8 font-bold text-gray-500 uppercase tracking-wider text-xs">Email</th>
                        <th className="text-left py-5 px-8 font-bold text-gray-500 uppercase tracking-wider text-xs">Role</th>
                        <th className="text-left py-5 px-8 font-bold text-gray-500 uppercase tracking-wider text-xs">Joined</th>
                        <th className="text-center py-5 px-8 font-bold text-gray-500 uppercase tracking-wider text-xs">Action</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-50">
                      {users.map(user => (
                        <tr key={user._id} className="hover:bg-orange-50/30 transition-colors group">
                          <td className="py-5 px-8 font-bold text-gray-800">{user.name}</td>
                          <td className="py-5 px-8 text-gray-500 font-medium">{user.email}</td>
                          <td className="py-5 px-8">
                            <span className={`px-4 py-1.5 rounded-full text-xs font-black uppercase tracking-widest ${roleStyles[user.role]}`}>
                              {user.role}
                            </span>
                          </td>
                          <td className="py-5 px-8 text-gray-500 font-medium text-sm">{new Date(user.createdAt).toLocaleDateString(undefined, { year: 'numeric', month: 'short', day: 'numeric' })}</td>
                          <td className="py-5 px-8 text-center">
                            {user.role !== 'admin' ? (
                              <button onClick={() => handleDelete(user._id)} className="p-2.5 bg-gray-50 hover:bg-red-500 text-gray-400 hover:text-white rounded-xl transition-all shadow-sm group-hover:shadow-md inline-flex items-center justify-center">
                                <Trash2 size={18} />
                              </button>
                            ) : (
                              <span className="text-gray-300 text-xs font-bold uppercase tracking-widest">-</span>
                            )}
                          </td>
                        </tr>
                      ))}
                      {users.length === 0 && (
                        <tr>
                          <td colSpan="5" className="py-12 text-center text-gray-500 font-medium">No users found.</td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
            )}
          </div>
        </main>
      </div>
    </div>
  );
};

export default ManageUsers;
