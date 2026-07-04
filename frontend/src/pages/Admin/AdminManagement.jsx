import { useState, useEffect } from 'react';
import { 
  CiUser, 
  CiMail, 
  CiPhone, 
  CiLock, 
  CiCirclePlus, 
  CiTrash, 
  CiSearch,
  CiSettings
} from 'react-icons/ci';
import API from '../../utils/api';

const AdminManagement = () => {
  const [admins, setAdmins] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phoneNumber: '',
    password: '',
    role: 'hotel_admin',
  });
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  useEffect(() => {
    fetchAdmins();
  }, []);

  async function fetchAdmins() {
    try {
      const { data } = await API.get('/auth/admins');
      if (data.success) setAdmins(data.data);
    } catch (err) {
      console.error("Error fetching admins:", err);
    }
  }

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    try {
      const { data } = await API.post('/auth/add-user', formData);
      if (data.success) {
        setSuccess('Admin account created successfully!');
        setIsModalOpen(false);
        setFormData({ fullName: '', email: '', phoneNumber: '', password: '', role: 'hotel_admin' });
        fetchAdmins();
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to create admin');
    }
  };

  const handleDeleteAdmin = async (id) => {
    if (!window.confirm("Are you sure you want to delete this admin?")) return;
    try {
      const { data } = await API.delete(`/auth/admins/${id}`);
      if (data.success) {
        setSuccess('Admin deleted successfully');
        fetchAdmins();
      }
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to delete admin');
    }
  };

  return (
    <div className="space-y-8 animate-fade-in-up">
      {success && (
        <div className="p-4 bg-emerald-50 text-emerald-600 border border-emerald-100 rounded font-bold flex justify-between items-center">
          {success}
          <button onClick={() => setSuccess('')} className="text-emerald-400 hover:text-emerald-600">
            <CiCirclePlus className="rotate-45" size={24} />
          </button>
        </div>
      )}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-2xl sm:text-3xl font-black text-zinc-900">Admin <span className="text-amber-600">Management</span></h2>
          <p className="text-zinc-500 font-medium text-sm sm:text-base">Create and manage hotel and restaurant administrators.</p>
        </div>
        <button 
          onClick={() => setIsModalOpen(true)}
          className="flex items-center gap-2 bg-amber-600 hover:bg-amber-700 text-white px-5 sm:px-6 py-3 rounded font-bold shadow-lg shadow-amber-900/10 active:scale-95 transition-all text-sm sm:text-base w-full sm:w-auto justify-center"
        >
          <CiCirclePlus size={24} />
          Create New Admin
        </button>
      </div>

      {/* Admin List Table */}
      <div className="bg-white rounded-md shadow-sm border border-zinc-100 overflow-hidden">
        <div className="p-6 sm:p-8 border-b border-zinc-50 flex items-center justify-between">
          <div className="relative w-full max-w-md">
            <CiSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-400" size={20} />
            <input 
              type="text" 
              placeholder="Search by name or email..." 
              className="w-full pl-12 pr-4 py-3 bg-zinc-50 border border-zinc-200 rounded focus:outline-none focus:ring-2 focus:ring-amber-500/20 text-sm"
            />
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse border border-zinc-200">
            <thead className="bg-zinc-100">
              <tr>
                <th className="px-4 py-3 text-[11px] font-bold uppercase tracking-widest text-zinc-600 border border-zinc-200 w-12 text-center whitespace-nowrap">Sl No.</th>
                <th className="px-4 py-3 text-[11px] font-bold uppercase tracking-widest text-zinc-600 border border-zinc-200 whitespace-nowrap">Name</th>
                <th className="px-4 py-3 text-[11px] font-bold uppercase tracking-widest text-zinc-600 border border-zinc-200 whitespace-nowrap">Email</th>
                <th className="px-4 py-3 text-[11px] font-bold uppercase tracking-widest text-zinc-600 border border-zinc-200 whitespace-nowrap">Phone</th>
                <th className="px-4 py-3 text-[11px] font-bold uppercase tracking-widest text-zinc-600 border border-zinc-200 whitespace-nowrap text-center">Role</th>
                <th className="px-4 py-3 text-[11px] font-bold uppercase tracking-widest text-zinc-600 border border-zinc-200 whitespace-nowrap text-center">Status</th>
                <th className="px-4 py-3 text-[11px] font-bold uppercase tracking-widest text-zinc-600 border border-zinc-200 text-center w-24 whitespace-nowrap">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-200">
              {admins.map((admin, index) => (
                <tr key={admin._id} className="hover:bg-zinc-50 transition-colors">
                  <td className="px-4 py-2 text-sm font-medium text-zinc-700 border border-zinc-200 text-center">{index + 1}</td>
                  <td className="px-4 py-2 border border-zinc-200 whitespace-nowrap">
                    <p className="text-sm font-bold text-zinc-900">{admin.fullName}</p>
                    <p className="text-[10px] text-zinc-500 font-medium">ID: {admin._id.slice(-8).toUpperCase()}</p>
                  </td>
                  <td className="px-4 py-2 text-sm font-bold text-zinc-700 border border-zinc-200 whitespace-nowrap">{admin.email}</td>
                  <td className="px-4 py-2 text-sm text-zinc-600 border border-zinc-200 whitespace-nowrap">{admin.phoneNumber || 'N/A'}</td>
                  <td className="px-4 py-2 border border-zinc-200 text-center whitespace-nowrap">
                    <span className={`px-2 py-1 rounded text-[10px] font-bold uppercase tracking-widest border ${
                      admin.role === 'super_admin' 
                        ? 'bg-purple-100 text-purple-700 border-purple-200' 
                        : admin.role === 'hotel_admin' 
                        ? 'bg-blue-100 text-blue-700 border-blue-200' 
                        : 'bg-amber-100 text-amber-700 border-amber-200'
                    }`}>
                      {admin.role.replace('_', ' ')}
                    </span>
                  </td>
                  <td className="px-4 py-2 border border-zinc-200 text-center whitespace-nowrap">
                    <span className="inline-flex items-center gap-1.5 px-2 py-1 rounded bg-emerald-50 text-[10px] font-bold text-emerald-700 uppercase tracking-widest border border-emerald-100">
                      <span className="w-1.5 h-1.5 rounded bg-emerald-500 shrink-0"></span>
                      Active
                    </span>
                  </td>
                  <td className="px-4 py-2 border border-zinc-200 text-center whitespace-nowrap">
                    {admin.role !== 'super_admin' && (
                      <button 
                        onClick={() => handleDeleteAdmin(admin._id)}
                        className="p-1.5 bg-zinc-100 text-zinc-600 rounded hover:bg-rose-100 hover:text-rose-700 transition-colors"
                      >
                        <CiTrash size={18} />
                      </button>
                    )}
                  </td>
                </tr>
              ))}
              {admins.length === 0 && (
                <tr>
                  <td colSpan="7" className="p-8 text-center text-zinc-500 font-bold border border-zinc-200">No admins found.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Create Admin Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-start justify-center p-4 bg-zinc-900/60 backdrop-blur-sm overflow-y-auto pt-10 pb-10">
          <div className="bg-white rounded-[32px] sm:rounded-[40px] w-full max-w-2xl overflow-hidden shadow-2xl animate-scale-up my-8">
            <div className="p-6 sm:p-10">
              <div className="flex justify-between items-start mb-8 sm:mb-10">
                <div>
                  <h3 className="text-xl sm:text-2xl font-black text-zinc-900">Create New <span className="text-amber-600">Admin</span></h3>
                  <p className="text-zinc-500 font-medium text-sm">Fill in the details to create a new administrator.</p>
                </div>
                <button onClick={() => setIsModalOpen(false)} className="text-zinc-400 hover:text-zinc-600 p-1">
                  <CiCirclePlus size={32} className="rotate-45" />
                </button>
              </div>

              {error && <div className="mb-6 p-4 bg-rose-50 text-rose-600 rounded text-sm font-bold border border-rose-100">{error}</div>}

              <form onSubmit={handleSubmit} className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
                <div className="space-y-2 sm:col-span-2">
                  <label className="text-xs font-black text-zinc-400 uppercase tracking-widest flex items-center gap-2">
                    <CiUser className="text-amber-600" /> Full Name
                  </label>
                  <input 
                    type="text" name="fullName" required value={formData.fullName} onChange={handleInputChange}
                    className="w-full px-5 sm:px-6 py-3.5 sm:py-4 bg-zinc-50 border border-zinc-200 rounded focus:outline-none focus:ring-2 focus:ring-amber-500/20 font-bold text-sm sm:text-base"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-black text-zinc-400 uppercase tracking-widest flex items-center gap-2">
                    <CiMail className="text-amber-600" /> Email Address
                  </label>
                  <input 
                    type="email" name="email" required value={formData.email} onChange={handleInputChange}
                    className="w-full px-5 sm:px-6 py-3.5 sm:py-4 bg-zinc-50 border border-zinc-200 rounded focus:outline-none focus:ring-2 focus:ring-amber-500/20 font-bold text-sm sm:text-base"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-black text-zinc-400 uppercase tracking-widest flex items-center gap-2">
                    <CiPhone className="text-amber-600" /> Phone Number
                  </label>
                  <input 
                    type="tel" name="phoneNumber" required value={formData.phoneNumber} onChange={handleInputChange}
                    minLength={10}
                    maxLength={10}
                    pattern="[0-9]{10}"
                    title="Please enter a valid 10-digit mobile number"
                    onInput={(e) => (e.target.value = e.target.value.replace(/[^0-9]/g, ''))}
                    className="w-full px-5 sm:px-6 py-3.5 sm:py-4 bg-zinc-50 border border-zinc-200 rounded focus:outline-none focus:ring-2 focus:ring-amber-500/20 font-bold text-sm sm:text-base"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-black text-zinc-400 uppercase tracking-widest flex items-center gap-2">
                    <CiLock className="text-amber-600" /> Password
                  </label>
                  <input 
                    type="password" name="password" required value={formData.password} onChange={handleInputChange}
                    className="w-full px-5 sm:px-6 py-3.5 sm:py-4 bg-zinc-50 border border-zinc-200 rounded focus:outline-none focus:ring-2 focus:ring-amber-500/20 font-bold text-sm sm:text-base"
                  />
                </div>
                <div className="space-y-2 sm:col-span-2">
                  <label className="text-xs font-black text-zinc-400 uppercase tracking-widest flex items-center gap-2">
                    <CiSettings className="text-amber-600" /> Admin Role
                  </label>
                  <select 
                    name="role" value={formData.role} onChange={handleInputChange}
                    className="w-full px-5 sm:px-6 py-3.5 sm:py-4 bg-zinc-50 border border-zinc-200 rounded focus:outline-none focus:ring-2 focus:ring-amber-500/20 font-bold appearance-none cursor-pointer text-sm sm:text-base"
                  >
                    <option value="hotel_admin">Hotel Admin</option>
                    <option value="restaurant_admin">Restaurant Admin</option>
                    <option value="super_admin">Super Admin</option>
                  </select>
                </div>

                <div className="col-span-2 pt-6">
                  <button 
                    type="submit"
                    className="w-full bg-zinc-900 hover:bg-black text-white py-5 rounded font-black uppercase tracking-widest shadow-xl shadow-zinc-200 active:scale-[0.98] transition-all"
                  >
                    Create Admin Account
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminManagement;
