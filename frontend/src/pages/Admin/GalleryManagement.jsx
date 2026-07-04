import { useState, useEffect } from 'react';
import { CiSearch, CiCirclePlus, CiTrash, CiImageOn, CiPlay1 } from 'react-icons/ci';
import API from '../../utils/api';

const GalleryManagement = () => {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [search, setSearch] = useState('');
  
  const [formData, setFormData] = useState({
    caption: '',
    mediaType: 'photo',
    category: 'hotel',
    status: 'active'
  });
  const [file, setFile] = useState(null);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  useEffect(() => {
    fetchData();
  }, [search]);

  async function fetchData() {
    setLoading(true);
    try {
      // Note: backend getGallery returns active items, but for CRUD we want to list them
      // In getGallery in backend: const items = await Gallery.find(query).sort({ createdAt: -1 });
      // Since it filters status: active by default, let's fetch using the standard api.
      const { data } = await API.get('/cms/gallery');
      if (data.success) {
        setItems(data.data || []);
      }
    } catch (err) {
      console.error("Error fetching gallery items:", err);
    } finally {
      setLoading(false);
    }
  }

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleFileChange = (e) => {
    setFile(e.target.files[0]);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    if (!file) {
      setError('Please select an image or video file.');
      return;
    }
    
    const form = new FormData();
    Object.keys(formData).forEach(key => form.append(key, formData[key]));
    form.append('image', file); // The backend upload.single expects "image" field name

    try {
      const { data } = await API.post('/cms/gallery', form, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });
      if (data.success) {
        setSuccess('Gallery item added successfully!');
        setIsModalOpen(false);
        setFormData({
          caption: '', mediaType: 'photo', category: 'hotel', status: 'active'
        });
        setFile(null);
        fetchData();
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to add gallery item');
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this gallery item?")) return;
    try {
      const { data } = await API.delete(`/cms/gallery/${id}`);
      if (data.success) {
        setSuccess('Gallery item deleted successfully');
        fetchData();
      }
    } catch (err) {
      alert(err.response?.data?.message || 'Delete failed');
    }
  };

  const serverUrl = import.meta.env.VITE_API_URL ? import.meta.env.VITE_API_URL.replace('/api', '') : 'http://localhost:3005';

  const filteredItems = items.filter(item => 
    item.caption?.toLowerCase().includes(search.toLowerCase()) ||
    item.category?.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-8 animate-fade-in-up">
      {success && (
        <div className="p-4 bg-emerald-50 text-emerald-600 border border-emerald-100 rounded font-bold flex justify-between items-center text-xs">
          {success}
          <button onClick={() => setSuccess('')} className="text-emerald-400 hover:text-emerald-600">
            <CiCirclePlus className="rotate-45" size={20} />
          </button>
        </div>
      )}
      
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h2 className="text-xl sm:text-2xl font-black text-zinc-900">Gallery <span className="text-amber-600">Management</span></h2>
          <p className="text-zinc-500 font-medium text-xs">Manage public website photos and videos.</p>
        </div>
        
        <button 
          onClick={() => setIsModalOpen(true)}
          className="flex items-center gap-2 bg-amber-600 hover:bg-amber-700 text-white px-4 py-2.5 rounded font-bold shadow-lg shadow-amber-900/10 active:scale-95 transition-all text-xs justify-center"
        >
          <CiCirclePlus size={20} />
          Add Gallery Item
        </button>
      </div>

      <div className="bg-white rounded-md shadow-xs border border-zinc-200 overflow-hidden">
        <div className="p-4 sm:p-6 border-b border-zinc-200 flex items-center justify-between">
          <div className="relative w-full max-w-xs">
            <CiSearch className="absolute left-3.5 top-1/2 -translate-y-1/2 text-zinc-400" size={18} />
            <input 
              type="text" 
              placeholder="Search by caption or category..." 
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-10 pr-4 py-2 bg-zinc-50 border border-zinc-200 rounded focus:outline-none focus:ring-2 focus:ring-amber-500/20 text-xs"
            />
          </div>
        </div>
        <div className="overflow-x-auto">
          {loading ? (
            <div className="p-8 text-center text-zinc-500 font-bold text-xs">Loading...</div>
          ) : (
            <table className="w-full text-left border-collapse border border-zinc-200 text-xs">
              <thead className="bg-zinc-100">
                <tr>
                  <th className="px-4 py-3 text-[11px] font-bold uppercase tracking-widest text-zinc-600 border border-zinc-200 w-12 text-center whitespace-nowrap">Sl No.</th>
                  <th className="px-4 py-3 text-[11px] font-bold uppercase tracking-widest text-zinc-600 border border-zinc-200 text-center whitespace-nowrap w-24">Media Preview</th>
                  <th className="px-4 py-3 text-[11px] font-bold uppercase tracking-widest text-zinc-600 border border-zinc-200 whitespace-nowrap">Caption</th>
                  <th className="px-4 py-3 text-[11px] font-bold uppercase tracking-widest text-zinc-600 border border-zinc-200 whitespace-nowrap">Category</th>
                  <th className="px-4 py-3 text-[11px] font-bold uppercase tracking-widest text-zinc-600 border border-zinc-200 whitespace-nowrap">Media Type</th>
                  <th className="px-4 py-3 text-[11px] font-bold uppercase tracking-widest text-zinc-600 border border-zinc-200 whitespace-nowrap">Status</th>
                  <th className="px-4 py-3 text-[11px] font-bold uppercase tracking-widest text-zinc-600 border border-zinc-200 whitespace-nowrap text-center w-24">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-200">
                {filteredItems.map((item, index) => {
                  const mediaUrl = item.image.startsWith('http') || item.image.startsWith('/') 
                    ? item.image 
                    : `${serverUrl}/${item.image.replace(/\\/g, '/').replace(/^src\//, '')}`;

                  return (
                    <tr key={item._id} className="hover:bg-zinc-50 transition-colors">
                      <td className="px-4 py-2 text-zinc-700 border border-zinc-200 text-center font-medium">{index + 1}</td>
                      <td className="px-4 py-2 border border-zinc-200 text-center">
                        <div className="w-12 h-12 mx-auto rounded overflow-hidden bg-zinc-900 border border-zinc-200 flex items-center justify-center relative">
                          {item.mediaType === 'video' ? (
                            <div className="w-full h-full flex items-center justify-center text-white bg-black">
                              <CiPlay1 size={20} />
                            </div>
                          ) : item.image ? (
                            <img src={mediaUrl} alt={item.caption} className="w-full h-full object-cover" />
                          ) : (
                            <CiImageOn size={20} className="text-zinc-400" />
                          )}
                        </div>
                      </td>
                      <td className="px-4 py-2 border border-zinc-200 font-semibold text-zinc-800">
                        {item.caption || <span className="text-zinc-400 italic">No Caption</span>}
                      </td>
                      <td className="px-4 py-2 border border-zinc-200 whitespace-nowrap capitalize">
                        <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-zinc-100 text-zinc-700 border border-zinc-200">
                          {item.category}
                        </span>
                      </td>
                      <td className="px-4 py-2 border border-zinc-200 whitespace-nowrap capitalize">
                        <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold ${
                          item.mediaType === 'video' ? 'bg-indigo-50 text-indigo-700 border border-indigo-200' : 'bg-amber-50 text-amber-700 border border-amber-200'
                        }`}>
                          {item.mediaType}
                        </span>
                      </td>
                      <td className="px-4 py-2 border border-zinc-200 whitespace-nowrap capitalize">
                        <span className={`inline-flex items-center gap-1 font-bold ${
                          item.status === 'active' ? 'text-emerald-600' : 'text-zinc-400'
                        }`}>
                          <span className={`w-1.5 h-1.5 rounded-full ${item.status === 'active' ? 'bg-emerald-500' : 'bg-zinc-300'}`}></span>
                          {item.status}
                        </span>
                      </td>
                      <td className="px-4 py-2 border border-zinc-200 text-center whitespace-nowrap">
                        <button 
                          onClick={() => handleDelete(item._id)}
                          className="p-1.5 bg-zinc-100 text-zinc-600 rounded hover:bg-rose-100 hover:text-rose-700 transition-colors"
                        >
                          <CiTrash size={16} />
                        </button>
                      </td>
                    </tr>
                  );
                })}
                {filteredItems.length === 0 && (
                  <tr>
                    <td colSpan="7" className="p-8 text-center text-zinc-500 font-bold border border-zinc-200">
                      No gallery items found.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          )}
        </div>
      </div>

      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-start justify-center p-4 bg-zinc-900/60 backdrop-blur-xs overflow-y-auto pt-10 pb-10">
          <div className="bg-white rounded w-full max-w-lg overflow-hidden shadow-2xl animate-scale-up my-8 border border-zinc-200">
            <div className="p-6 sm:p-8">
              <div className="flex justify-between items-start mb-6">
                <div>
                  <h3 className="text-lg font-black text-zinc-900">Add <span className="text-amber-600">Gallery Item</span></h3>
                </div>
                <button onClick={() => setIsModalOpen(false)} className="text-zinc-400 hover:text-zinc-600 p-1">
                  <CiCirclePlus size={28} className="rotate-45" />
                </button>
              </div>

              {error && <div className="mb-4 p-3 bg-rose-50 text-rose-600 rounded text-xs font-bold border border-rose-100">{error}</div>}

              <form onSubmit={handleSubmit} className="space-y-4">
                
                <div className="space-y-1.5">
                  <label className="text-[10px] font-black text-zinc-400 uppercase tracking-widest">Caption / Title</label>
                  <input 
                    type="text" 
                    name="caption" 
                    required 
                    value={formData.caption} 
                    onChange={handleInputChange} 
                    className="w-full px-4 py-2.5 bg-zinc-50 border border-zinc-200 rounded focus:ring-2 focus:ring-amber-500/20 font-bold text-xs" 
                    placeholder="Enter visual caption..."
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-black text-zinc-400 uppercase tracking-widest">Category</label>
                    <select 
                      name="category" 
                      required 
                      value={formData.category} 
                      onChange={handleInputChange} 
                      className="w-full px-4 py-2.5 bg-zinc-50 border border-zinc-200 rounded focus:ring-2 focus:ring-amber-500/20 font-bold text-xs appearance-none"
                    >
                      <option value="hotel">Hotel</option>
                      <option value="room">Room</option>
                      <option value="restaurant">Restaurant</option>
                      <option value="food">Food</option>
                      <option value="events">Events</option>
                    </select>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-[10px] font-black text-zinc-400 uppercase tracking-widest">Media Type</label>
                    <select 
                      name="mediaType" 
                      required 
                      value={formData.mediaType} 
                      onChange={handleInputChange} 
                      className="w-full px-4 py-2.5 bg-zinc-50 border border-zinc-200 rounded focus:ring-2 focus:ring-amber-500/20 font-bold text-xs appearance-none"
                    >
                      <option value="photo">Photo (Image)</option>
                      <option value="video">Video</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-black text-zinc-400 uppercase tracking-widest">Status</label>
                    <select 
                      name="status" 
                      required 
                      value={formData.status} 
                      onChange={handleInputChange} 
                      className="w-full px-4 py-2.5 bg-zinc-50 border border-zinc-200 rounded focus:ring-2 focus:ring-amber-500/20 font-bold text-xs appearance-none"
                    >
                      <option value="active">Active</option>
                      <option value="inactive">Inactive</option>
                    </select>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-[10px] font-black text-zinc-400 uppercase tracking-widest">Select File</label>
                    <input 
                      type="file" 
                      required 
                      accept={formData.mediaType === 'video' ? 'video/*' : 'image/*'} 
                      onChange={handleFileChange} 
                      className="w-full px-2 py-1.5 bg-zinc-50 border border-zinc-200 rounded text-[11px]" 
                    />
                  </div>
                </div>

                <div className="pt-4">
                  <button type="submit" className="w-full bg-zinc-900 hover:bg-black text-white py-3.5 rounded font-black uppercase tracking-widest text-[11px] shadow-md shadow-zinc-200 active:scale-[0.98] transition-all">
                    Submit Gallery Item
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

export default GalleryManagement;
