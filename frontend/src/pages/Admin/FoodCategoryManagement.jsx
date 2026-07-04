import { useState, useEffect } from 'react';
import { CiCirclePlus, CiTrash, CiImageOn } from 'react-icons/ci';
import API from '../../utils/api';

const FoodCategoryManagement = () => {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [formData, setFormData] = useState({ name: '', status: 'Active' });
  const [image, setImage] = useState(null);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  useEffect(() => {
    fetchCategories();
  }, []);

  async function fetchCategories() {
    setLoading(true);
    try {
      const { data } = await API.get('/restaurant/food-categories');
      if (data.success) setCategories(data.data || []);
    } catch (err) {
      console.error("Error fetching food categories:", err);
    } finally {
      setLoading(false);
    }
  }

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleFileChange = (e) => {
    setImage(e.target.files[0]);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    
    const form = new FormData();
    form.append('name', formData.name);
    form.append('status', formData.status);
    if (image) form.append('image', image);

    try {
      const { data } = await API.post('/restaurant/food-categories', form, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });
      if (data.success) {
        setSuccess('Category created successfully!');
        setIsModalOpen(false);
        setFormData({ name: '', status: 'Active' });
        setImage(null);
        fetchCategories();
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to create category');
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this category?")) return;
    try {
      const { data } = await API.delete(`/restaurant/food-categories/${id}`);
      if (data.success) {
        setSuccess('Category deleted');
        fetchCategories();
      }
    } catch (err) {
      alert(err.response?.data?.message || 'Delete failed');
    }
  };

  const serverUrl = import.meta.env.VITE_API_URL ? import.meta.env.VITE_API_URL.replace('/api', '') : 'http://localhost:3005';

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
      
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h2 className="text-2xl sm:text-3xl font-black text-zinc-900">Food <span className="text-amber-600">Categories</span></h2>
          <p className="text-zinc-500 font-medium text-sm sm:text-base">Manage restaurant menu categories.</p>
        </div>
        
        <button 
          onClick={() => setIsModalOpen(true)}
          className="flex items-center gap-2 bg-amber-600 hover:bg-amber-700 text-white px-5 py-3 rounded font-bold shadow-lg shadow-amber-900/10 active:scale-95 transition-all text-sm justify-center"
        >
          <CiCirclePlus size={24} />
          Add Category
        </button>
      </div>

      <div className="bg-white rounded-md shadow-sm border border-zinc-100 overflow-hidden">
        <div className="overflow-x-auto">
          {loading ? (
            <div className="p-8 text-center text-zinc-500 font-bold">Loading...</div>
          ) : (
            <table className="w-full text-left border-collapse border border-zinc-200">
              <thead className="bg-zinc-100">
                <tr>
                  <th className="px-4 py-3 text-[11px] font-bold uppercase tracking-widest text-zinc-600 border border-zinc-200 w-12 text-center whitespace-nowrap">Sl No.</th>
                  <th className="px-4 py-3 text-[11px] font-bold uppercase tracking-widest text-zinc-600 border border-zinc-200 text-center whitespace-nowrap w-24">Image</th>
                  <th className="px-4 py-3 text-[11px] font-bold uppercase tracking-widest text-zinc-600 border border-zinc-200 whitespace-nowrap">Category Name</th>
                  <th className="px-4 py-3 text-[11px] font-bold uppercase tracking-widest text-zinc-600 border border-zinc-200 whitespace-nowrap text-center">Status</th>
                  <th className="px-4 py-3 text-[11px] font-bold uppercase tracking-widest text-zinc-600 border border-zinc-200 whitespace-nowrap text-center w-24">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-200">
                {categories.map((cat, index) => (
                  <tr key={cat._id} className="hover:bg-zinc-50 transition-colors">
                    <td className="px-4 py-2 text-sm font-medium text-zinc-700 border border-zinc-200 text-center">{index + 1}</td>
                    <td className="px-4 py-2 border border-zinc-200 text-center">
                      <div className="w-12 h-12 mx-auto rounded overflow-hidden bg-zinc-100 border border-zinc-200 flex items-center justify-center">
                        {cat.image ? (
                          <img src={`${serverUrl}/${cat.image.replace(/\\/g, '/').replace(/^src\//, '')}`} alt={cat.name} className="w-full h-full object-cover" />
                        ) : (
                          <CiImageOn size={24} className="text-zinc-400" />
                        )}
                      </div>
                    </td>
                    <td className="px-4 py-2 text-sm font-bold text-zinc-900 border border-zinc-200 whitespace-nowrap">{cat.name}</td>
                    <td className="px-4 py-2 border border-zinc-200 text-center whitespace-nowrap">
                      <span className={`px-2 py-1 rounded text-[10px] font-bold uppercase tracking-widest ${
                        cat.status === 'Active' ? 'bg-emerald-100 text-emerald-700' : 'bg-rose-100 text-rose-700'
                      }`}>
                        {cat.status}
                      </span>
                    </td>
                    <td className="px-4 py-2 border border-zinc-200 text-center whitespace-nowrap">
                      <button 
                        onClick={() => handleDelete(cat._id)}
                        className="p-1.5 bg-zinc-100 text-zinc-600 rounded hover:bg-rose-100 hover:text-rose-700 transition-colors"
                      >
                        <CiTrash size={18} />
                      </button>
                    </td>
                  </tr>
                ))}
                {categories.length === 0 && (
                  <tr>
                    <td colSpan="5" className="p-8 text-center text-zinc-500 font-bold border border-zinc-200">
                      No categories found.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          )}
        </div>
      </div>

      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-start justify-center p-4 bg-zinc-900/60 backdrop-blur-sm overflow-y-auto pt-10 pb-10">
          <div className="bg-white rounded w-full max-w-md overflow-hidden shadow-2xl animate-scale-up my-8">
            <div className="p-6 sm:p-10">
              <div className="flex justify-between items-start mb-8">
                <div>
                  <h3 className="text-xl sm:text-2xl font-black text-zinc-900">Add <span className="text-amber-600">Category</span></h3>
                </div>
                <button onClick={() => setIsModalOpen(false)} className="text-zinc-400 hover:text-zinc-600 p-1">
                  <CiCirclePlus size={32} className="rotate-45" />
                </button>
              </div>

              {error && <div className="mb-6 p-4 bg-rose-50 text-rose-600 rounded text-sm font-bold border border-rose-100">{error}</div>}

              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="space-y-2">
                  <label className="text-xs font-black text-zinc-400 uppercase tracking-widest">Category Name</label>
                  <input type="text" name="name" required value={formData.name} onChange={handleInputChange} className="w-full px-5 py-3.5 bg-zinc-50 border border-zinc-200 rounded focus:ring-2 focus:ring-amber-500/20 font-bold text-sm" />
                </div>
                
                <div className="space-y-2">
                  <label className="text-xs font-black text-zinc-400 uppercase tracking-widest">Category Image</label>
                  <input type="file" name="image" accept="image/*" onChange={handleFileChange} className="w-full px-5 py-3 bg-zinc-50 border border-zinc-200 rounded text-sm" />
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-black text-zinc-400 uppercase tracking-widest">Status</label>
                  <select name="status" value={formData.status} onChange={handleInputChange} className="w-full px-5 py-3.5 bg-zinc-50 border border-zinc-200 rounded focus:ring-2 focus:ring-amber-500/20 font-bold text-sm appearance-none">
                    <option value="Active">Active</option>
                    <option value="Inactive">Inactive</option>
                  </select>
                </div>

                <div className="pt-4">
                  <button type="submit" className="w-full bg-zinc-900 hover:bg-black text-white py-5 rounded font-black uppercase tracking-widest shadow-xl shadow-zinc-200 active:scale-[0.98] transition-all">
                    Submit Category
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

export default FoodCategoryManagement;
