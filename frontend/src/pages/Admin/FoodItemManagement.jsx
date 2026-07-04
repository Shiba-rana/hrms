import { useState, useEffect } from 'react';
import { CiSearch, CiCirclePlus, CiTrash, CiImageOn } from 'react-icons/ci';
import API from '../../utils/api';

const FoodItemManagement = () => {
  const [items, setItems] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [search, setSearch] = useState('');
  
  const [formData, setFormData] = useState({
    foodCategory: '',
    subCategory: 'Indian',
    foodType: 'Veg',
    name: '',
    description: '',
    price: '',
    discountPrice: ''
  });
  const [image, setImage] = useState(null);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  useEffect(() => {
    fetchData();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [search]);

  async function fetchData() {
    setLoading(true);
    try {
      const [itemsRes, catsRes] = await Promise.all([
        API.get(`/restaurant/food-items?search=${search}`),
        API.get('/restaurant/food-categories')
      ]);
      if (itemsRes.data.success) setItems(itemsRes.data.data.items || []);
      if (catsRes.data.success) setCategories(catsRes.data.data || []);
    } catch (err) {
      console.error("Error fetching data:", err);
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
    Object.keys(formData).forEach(key => form.append(key, formData[key]));
    if (image) form.append('image', image);

    try {
      const { data } = await API.post('/restaurant/food-items', form, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });
      if (data.success) {
        setSuccess('Food item created successfully!');
        setIsModalOpen(false);
        setFormData({
          foodCategory: '', subCategory: 'Indian', foodType: 'Veg', name: '', description: '', price: '', discountPrice: ''
        });
        setImage(null);
        fetchData();
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to create food item');
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this food item?")) return;
    try {
      const { data } = await API.delete(`/restaurant/food-items/${id}`);
      if (data.success) {
        setSuccess('Food item deleted');
        fetchData();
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
          <h2 className="text-2xl sm:text-3xl font-black text-zinc-900">Food <span className="text-amber-600">Items</span></h2>
          <p className="text-zinc-500 font-medium text-sm sm:text-base">Manage restaurant menu items.</p>
        </div>
        
        <button 
          onClick={() => setIsModalOpen(true)}
          className="flex items-center gap-2 bg-amber-600 hover:bg-amber-700 text-white px-5 py-3 rounded font-bold shadow-lg shadow-amber-900/10 active:scale-95 transition-all text-sm justify-center"
        >
          <CiCirclePlus size={24} />
          Add Food Item
        </button>
      </div>

      <div className="bg-white rounded-md shadow-sm border border-zinc-100 overflow-hidden">
        <div className="p-6 sm:p-8 border-b border-zinc-50 flex items-center justify-between">
          <div className="relative w-full max-w-md">
            <CiSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-400" size={20} />
            <input 
              type="text" 
              placeholder="Search items..." 
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-12 pr-4 py-3 bg-zinc-50 border border-zinc-200 rounded focus:outline-none focus:ring-2 focus:ring-amber-500/20 text-sm"
            />
          </div>
        </div>
        <div className="overflow-x-auto">
          {loading ? (
            <div className="p-8 text-center text-zinc-500 font-bold">Loading...</div>
          ) : (
            <table className="w-full text-left border-collapse border border-zinc-200">
              <thead className="bg-zinc-100">
                <tr>
                  <th className="px-4 py-3 text-[11px] font-bold uppercase tracking-widest text-zinc-600 border border-zinc-200 w-12 text-center whitespace-nowrap">Sl No.</th>
                  <th className="px-4 py-3 text-[11px] font-bold uppercase tracking-widest text-zinc-600 border border-zinc-200 text-center whitespace-nowrap w-24">Image</th>
                  <th className="px-4 py-3 text-[11px] font-bold uppercase tracking-widest text-zinc-600 border border-zinc-200 whitespace-nowrap">Food Details</th>
                  <th className="px-4 py-3 text-[11px] font-bold uppercase tracking-widest text-zinc-600 border border-zinc-200 whitespace-nowrap">Category Info</th>
                  <th className="px-4 py-3 text-[11px] font-bold uppercase tracking-widest text-zinc-600 border border-zinc-200 whitespace-nowrap text-right">Pricing</th>
                  <th className="px-4 py-3 text-[11px] font-bold uppercase tracking-widest text-zinc-600 border border-zinc-200 whitespace-nowrap text-center w-24">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-200">
                {items.map((item, index) => (
                  <tr key={item._id} className="hover:bg-zinc-50 transition-colors">
                    <td className="px-4 py-2 text-sm font-medium text-zinc-700 border border-zinc-200 text-center">{index + 1}</td>
                    <td className="px-4 py-2 border border-zinc-200 text-center">
                      <div className="w-12 h-12 mx-auto rounded overflow-hidden bg-zinc-100 border border-zinc-200 flex items-center justify-center">
                        {item.image ? (
                          <img src={`${serverUrl}/${item.image.replace(/\\/g, '/').replace(/^src\//, '')}`} alt={item.name} className="w-full h-full object-cover" />
                        ) : (
                          <CiImageOn size={24} className="text-zinc-400" />
                        )}
                      </div>
                    </td>
                    <td className="px-4 py-2 border border-zinc-200 whitespace-nowrap">
                      <p className="text-sm font-bold text-zinc-900">{item.name}</p>
                      <p className="text-[10px] text-zinc-500 max-w-[200px] truncate">{item.description}</p>
                      <span className={`inline-block mt-1 px-2 py-0.5 rounded text-[9px] font-black uppercase tracking-widest ${
                        item.foodType === 'Veg' ? 'bg-emerald-100 text-emerald-700' :
                        item.foodType === 'Vegan' ? 'bg-green-100 text-green-700' :
                        item.foodType === 'Egg' ? 'bg-amber-100 text-amber-700' : 'bg-rose-100 text-rose-700'
                      }`}>{item.foodType}</span>
                    </td>
                    <td className="px-4 py-2 text-sm text-zinc-600 border border-zinc-200 whitespace-nowrap">
                      <p className="font-bold text-zinc-700">{item.foodCategory?.name}</p>
                      <p className="text-[10px] uppercase tracking-widest">{item.subCategory}</p>
                    </td>
                    <td className="px-4 py-2 border border-zinc-200 text-right whitespace-nowrap">
                      {item.discountPrice > 0 ? (
                        <>
                          <p className="text-sm font-black text-amber-600">₹{item.discountPrice}</p>
                          <p className="text-[10px] text-zinc-400 line-through">₹{item.price}</p>
                        </>
                      ) : (
                        <p className="text-sm font-black text-zinc-900">₹{item.price}</p>
                      )}
                    </td>
                    <td className="px-4 py-2 border border-zinc-200 text-center whitespace-nowrap">
                      <button 
                        onClick={() => handleDelete(item._id)}
                        className="p-1.5 bg-zinc-100 text-zinc-600 rounded hover:bg-rose-100 hover:text-rose-700 transition-colors"
                      >
                        <CiTrash size={18} />
                      </button>
                    </td>
                  </tr>
                ))}
                {items.length === 0 && (
                  <tr>
                    <td colSpan="6" className="p-8 text-center text-zinc-500 font-bold border border-zinc-200">
                      No food items found.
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
          <div className="bg-white rounded w-full max-w-2xl overflow-hidden shadow-2xl animate-scale-up my-8">
            <div className="p-6 sm:p-10">
              <div className="flex justify-between items-start mb-8">
                <div>
                  <h3 className="text-xl sm:text-2xl font-black text-zinc-900">Add <span className="text-amber-600">Food Item</span></h3>
                </div>
                <button onClick={() => setIsModalOpen(false)} className="text-zinc-400 hover:text-zinc-600 p-1">
                  <CiCirclePlus size={32} className="rotate-45" />
                </button>
              </div>

              {error && <div className="mb-6 p-4 bg-rose-50 text-rose-600 rounded text-sm font-bold border border-rose-100">{error}</div>}

              <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
                
                <div className="space-y-2 md:col-span-2">
                  <label className="text-xs font-black text-zinc-400 uppercase tracking-widest">Food Name</label>
                  <input type="text" name="name" required value={formData.name} onChange={handleInputChange} className="w-full px-5 py-3.5 bg-zinc-50 border border-zinc-200 rounded focus:ring-2 focus:ring-amber-500/20 font-bold text-sm" />
                </div>

                <div className="space-y-2 md:col-span-2">
                  <label className="text-xs font-black text-zinc-400 uppercase tracking-widest">Description</label>
                  <textarea name="description" required value={formData.description} onChange={handleInputChange} className="w-full px-5 py-3.5 bg-zinc-50 border border-zinc-200 rounded focus:ring-2 focus:ring-amber-500/20 font-bold text-sm resize-none"></textarea>
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-black text-zinc-400 uppercase tracking-widest">Food Category</label>
                  <select name="foodCategory" required value={formData.foodCategory} onChange={handleInputChange} className="w-full px-5 py-3.5 bg-zinc-50 border border-zinc-200 rounded focus:ring-2 focus:ring-amber-500/20 font-bold text-sm appearance-none">
                    <option value="">-- Select Category --</option>
                    {categories.map(c => (
                      <option key={c._id} value={c._id}>{c.name}</option>
                    ))}
                  </select>
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-black text-zinc-400 uppercase tracking-widest">Sub Category</label>
                  <select name="subCategory" required value={formData.subCategory} onChange={handleInputChange} className="w-full px-5 py-3.5 bg-zinc-50 border border-zinc-200 rounded focus:ring-2 focus:ring-amber-500/20 font-bold text-sm appearance-none">
                    <option value="Indian">Indian</option>
                    <option value="Chinese">Chinese</option>
                    <option value="Continental">Continental</option>
                    <option value="Tandoor">Tandoor</option>
                  </select>
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-black text-zinc-400 uppercase tracking-widest">Food Type</label>
                  <select name="foodType" required value={formData.foodType} onChange={handleInputChange} className="w-full px-5 py-3.5 bg-zinc-50 border border-zinc-200 rounded focus:ring-2 focus:ring-amber-500/20 font-bold text-sm appearance-none">
                    <option value="Veg">Veg</option>
                    <option value="Non-Veg">Non-Veg</option>
                    <option value="Egg">Egg</option>
                    <option value="Vegan">Vegan</option>
                  </select>
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-black text-zinc-400 uppercase tracking-widest">Food Image</label>
                  <input type="file" name="image" accept="image/*" onChange={handleFileChange} className="w-full px-5 py-3 bg-zinc-50 border border-zinc-200 rounded text-sm" />
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-black text-zinc-400 uppercase tracking-widest">Price (₹)</label>
                  <input type="number" name="price" required value={formData.price} onChange={handleInputChange} className="w-full px-5 py-3.5 bg-zinc-50 border border-zinc-200 rounded focus:ring-2 focus:ring-amber-500/20 font-bold text-sm" />
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-black text-zinc-400 uppercase tracking-widest">Discount Price (₹)</label>
                  <input type="number" name="discountPrice" value={formData.discountPrice} onChange={handleInputChange} className="w-full px-5 py-3.5 bg-zinc-50 border border-zinc-200 rounded focus:ring-2 focus:ring-amber-500/20 font-bold text-sm" />
                </div>

                <div className="md:col-span-2 pt-6">
                  <button type="submit" className="w-full bg-zinc-900 hover:bg-black text-white py-5 rounded font-black uppercase tracking-widest shadow-xl shadow-zinc-200 active:scale-[0.98] transition-all">
                    Submit Food Item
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

export default FoodItemManagement;
