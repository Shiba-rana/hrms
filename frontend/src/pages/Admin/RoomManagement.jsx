import { useState, useEffect } from 'react';
import { 
  CiHome, 
  CiCirclePlus, 
  CiTrash, 
  CiEdit, 
  CiViewList 
} from 'react-icons/ci';
import API from '../../utils/api';

const RoomManagement = () => {
  const [rooms, setRooms] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('rooms'); // 'rooms', 'categories'
  
  // Modals
  const [isRoomModalOpen, setIsRoomModalOpen] = useState(false);
  const [isCategoryModalOpen, setIsCategoryModalOpen] = useState(false);
  const [editingRoomId, setEditingRoomId] = useState(null);

  // Form states
  const [roomForm, setRoomForm] = useState({
    roomNumber: '',
    category: '',
    roomType: 'Single',
    floorNumber: '1',
    acType: 'AC',
    price: '',
    amenities: '',
    description: '',
    status: 'Available'
  });
  const [roomImages, setRoomImages] = useState(null);
  
  const [categoryName, setCategoryName] = useState('');
  
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const serverUrl = import.meta.env.VITE_API_URL ? import.meta.env.VITE_API_URL.replace('/api', '') : 'http://localhost:3005';

  useEffect(() => {
    fetchCategories();
    fetchRooms();
  }, []);

  async function fetchCategories() {
    try {
      const { data } = await API.get('/hotel/room-categories');
      if (data.success) setCategories(data.data || []);
    } catch (err) {
      console.error("Failed to fetch room categories:", err);
    }
  }

  async function fetchRooms() {
    setLoading(true);
    try {
      const { data } = await API.get('/hotel/rooms?limit=100');
      if (data.success) setRooms(data.data.rooms || []);
    } catch (err) {
      console.error("Failed to fetch rooms:", err);
    } finally {
      setLoading(false);
    }
  }

  // Handlers
  const handleRoomInputChange = (e) => {
    const { name, value } = e.target;
    setRoomForm(prev => ({ ...prev, [name]: value }));
  };

  const openAddRoomModal = () => {
    setError('');
    setEditingRoomId(null);
    setRoomForm({
      roomNumber: '', category: categories[0]?._id || '', roomType: 'Single', floorNumber: '1', acType: 'AC', price: '', amenities: 'WiFi, TV, Geyser', description: '', status: 'Available'
    });
    setRoomImages(null);
    setIsRoomModalOpen(true);
  };

  const openEditRoomModal = (room) => {
    setError('');
    setEditingRoomId(room._id);
    setRoomForm({
      roomNumber: room.roomNumber,
      category: room.category?._id || '',
      roomType: room.roomType || 'Single',
      floorNumber: room.floorNumber || '1',
      acType: room.acType || 'AC',
      price: room.price || 0,
      amenities: Array.isArray(room.amenities) ? room.amenities.join(', ') : room.amenities || '',
      description: room.description || '',
      status: room.status || 'Available'
    });
    setRoomImages(null);
    setIsRoomModalOpen(true);
  };

  const handleRoomSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    const formData = new FormData();
    Object.keys(roomForm).forEach(key => {
      if (key === 'amenities') {
        const amenitiesArr = roomForm[key].split(',').map(item => item.trim()).filter(Boolean);
        formData.append('amenities', JSON.stringify(amenitiesArr));
      } else {
        formData.append(key, roomForm[key]);
      }
    });

    if (roomImages) {
      Array.from(roomImages).forEach(file => {
        formData.append('images', file);
      });
    }

    try {
      if (editingRoomId) {
        const { data } = await API.put(`/hotel/rooms/${editingRoomId}`, formData, { headers: { 'Content-Type': 'multipart/form-data' } });
        if (data.success) setSuccess('Room updated successfully');
      } else {
        const { data } = await API.post('/hotel/rooms', formData, { headers: { 'Content-Type': 'multipart/form-data' } });
        if (data.success) setSuccess('Room created successfully');
      }
      setIsRoomModalOpen(false);
      fetchRooms();
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to save room');
    }
  };

  const handleDeleteRoom = async (id) => {
    if (!window.confirm("Are you sure you want to delete this room?")) return;
    try {
      const { data } = await API.delete(`/hotel/rooms/${id}`);
      if (data.success) {
        setSuccess('Room deleted');
        fetchRooms();
      }
    } catch (err) {
      alert(err.response?.data?.message || 'Delete failed');
    }
  };

  // Category Submit
  const handleCategorySubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    try {
      const { data } = await API.post('/hotel/room-categories', { name: categoryName });
      if (data.success) {
        setSuccess('Category created successfully');
        setCategoryName('');
        setIsCategoryModalOpen(false);
        fetchCategories();
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to create category');
    }
  };

  const handleDeleteCategory = async (id) => {
    if (!window.confirm("Delete this category? Ensure no rooms are currently linked to it.")) return;
    try {
      const { data } = await API.delete(`/hotel/room-categories/${id}`);
      if (data.success) {
        setSuccess('Category deleted');
        fetchCategories();
      }
    } catch (err) {
      alert(err.response?.data?.message || 'Delete failed');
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

      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h2 className="text-2xl sm:text-3xl font-black text-zinc-900">Hotel Room <span className="text-amber-600">Management</span></h2>
          <p className="text-zinc-500 font-medium text-sm sm:text-base">Add, edit, and manage rooms and room categories.</p>
        </div>
        
        <div className="flex flex-col sm:flex-row gap-3 w-full md:w-auto">
          <button 
            onClick={() => setIsCategoryModalOpen(true)}
            className="flex items-center gap-2 bg-zinc-900 hover:bg-black text-white px-5 py-3 rounded font-bold shadow-lg text-sm justify-center"
          >
            <CiCirclePlus size={24} /> Add Category
          </button>
          <button 
            onClick={openAddRoomModal}
            className="flex items-center gap-2 bg-amber-600 hover:bg-amber-700 text-white px-5 py-3 rounded font-bold shadow-lg text-sm justify-center"
          >
            <CiCirclePlus size={24} /> Add New Room
          </button>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex gap-2">
        <button 
          onClick={() => setActiveTab('rooms')} 
          className={`flex items-center gap-2 px-6 py-3 rounded font-bold text-sm transition-all ${activeTab === 'rooms' ? 'bg-zinc-900 text-white' : 'bg-white text-zinc-500 border border-zinc-200 hover:bg-zinc-50'}`}
        >
          <CiHome size={20} /> Room List
        </button>
        <button 
          onClick={() => setActiveTab('categories')} 
          className={`flex items-center gap-2 px-6 py-3 rounded font-bold text-sm transition-all ${activeTab === 'categories' ? 'bg-zinc-900 text-white' : 'bg-white text-zinc-500 border border-zinc-200 hover:bg-zinc-50'}`}
        >
          <CiViewList size={20} /> Categories ({categories.length})
        </button>
      </div>

      {/* Rooms Content */}
      {activeTab === 'rooms' && (
      <div className="bg-white rounded-md shadow-sm border border-zinc-100 overflow-hidden">
          <div className="overflow-x-auto">
            {loading ? (
              <div className="p-8 text-center text-zinc-500 font-bold">Loading rooms...</div>
            ) : (
              <table className="w-full text-left border-collapse border border-zinc-200">
                <thead className="bg-zinc-100">
                  <tr>
                    <th className="px-4 py-3 text-[11px] font-bold uppercase tracking-widest text-zinc-600 border border-zinc-200 whitespace-nowrap w-12 text-center">Sl No.</th>
                    <th className="px-4 py-3 text-[11px] font-bold uppercase tracking-widest text-zinc-600 border border-zinc-200 whitespace-nowrap text-center">Image</th>
                    <th className="px-4 py-3 text-[11px] font-bold uppercase tracking-widest text-zinc-600 border border-zinc-200 whitespace-nowrap">Room No</th>
                    <th className="px-4 py-3 text-[11px] font-bold uppercase tracking-widest text-zinc-600 border border-zinc-200 whitespace-nowrap">Category</th>
                    <th className="px-4 py-3 text-[11px] font-bold uppercase tracking-widest text-zinc-600 border border-zinc-200 whitespace-nowrap">Bed Type</th>
                    <th className="px-4 py-3 text-[11px] font-bold uppercase tracking-widest text-zinc-600 border border-zinc-200 whitespace-nowrap">Floor</th>
                    <th className="px-4 py-3 text-[11px] font-bold uppercase tracking-widest text-zinc-600 border border-zinc-200 whitespace-nowrap">AC/Non-AC</th>
                    <th className="px-4 py-3 text-[11px] font-bold uppercase tracking-widest text-zinc-600 border border-zinc-200 whitespace-nowrap">Price (₹)</th>
                    <th className="px-4 py-3 text-[11px] font-bold uppercase tracking-widest text-zinc-600 border border-zinc-200 whitespace-nowrap text-center">Status</th>
                    <th className="px-4 py-3 text-[11px] font-bold uppercase tracking-widest text-zinc-600 border border-zinc-200 whitespace-nowrap text-center">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-zinc-200">
                  {rooms.map((room, index) => (
                    <tr key={room._id} className="hover:bg-zinc-50 transition-colors group">
                      <td className="px-4 py-2 text-sm font-medium text-zinc-700 border border-zinc-200 text-center">{index + 1}</td>
                      <td className="px-4 py-2 border border-zinc-200 text-center">
                        <div className="w-10 h-10 mx-auto rounded overflow-hidden bg-zinc-100 border border-zinc-200">
                          {room.images && room.images.length > 0 ? (
                            <img src={`${serverUrl}/${room.images[0].replace(/\\/g, '/').replace(/^src\//, '')}`} alt={room.roomNumber} className="w-full h-full object-cover" />
                          ) : (
                            <div className="w-full h-full flex items-center justify-center text-zinc-400 font-bold"><CiHome size={18} /></div>
                          )}
                        </div>
                      </td>
                      <td className="px-4 py-2 text-sm font-bold text-zinc-900 border border-zinc-200 whitespace-nowrap">{room.roomNumber}</td>
                      <td className="px-4 py-2 text-sm text-zinc-700 border border-zinc-200 whitespace-nowrap">{room.category?.name || 'N/A'}</td>
                      <td className="px-4 py-2 text-sm text-zinc-700 border border-zinc-200 whitespace-nowrap">{room.roomType}</td>
                      <td className="px-4 py-2 text-sm text-zinc-700 border border-zinc-200 whitespace-nowrap">{room.floorNumber}</td>
                      <td className="px-4 py-2 text-sm text-zinc-700 border border-zinc-200 whitespace-nowrap">{room.acType}</td>
                      <td className="px-4 py-2 text-sm font-bold text-amber-600 border border-zinc-200 whitespace-nowrap">₹{room.price}</td>
                      <td className="px-4 py-2 text-sm border border-zinc-200 text-center whitespace-nowrap">
                        <span className={`px-2 py-1 rounded text-[10px] font-bold uppercase tracking-widest ${room.status === 'Available' ? 'bg-emerald-100 text-emerald-700' : room.status === 'Unavailable' ? 'bg-rose-100 text-rose-700' : 'bg-amber-100 text-amber-700'}`}>
                          {room.status}
                        </span>
                      </td>
                      <td className="px-4 py-2 border border-zinc-200 whitespace-nowrap">
                        <div className="flex items-center justify-center gap-2">
                          <button onClick={() => openEditRoomModal(room)} className="p-1.5 bg-zinc-100 text-zinc-600 rounded hover:bg-amber-100 hover:text-amber-700 transition-colors"><CiEdit size={18} /></button>
                          <button onClick={() => handleDeleteRoom(room._id)} className="p-1.5 bg-zinc-100 text-zinc-600 rounded hover:bg-rose-100 hover:text-rose-700 transition-colors"><CiTrash size={18} /></button>
                        </div>
                      </td>
                    </tr>
                  ))}
                  {rooms.length === 0 && (
                    <tr>
                      <td colSpan="10" className="p-8 text-center text-zinc-500 font-bold border border-zinc-200">No rooms available. Create your first room!</td>
                    </tr>
                  )}
                </tbody>
              </table>
            )}
          </div>
        </div>
      )}

      {/* Categories Content */}
      {activeTab === 'categories' && (
        <div className="bg-white rounded-md shadow-sm border border-zinc-100 overflow-hidden max-w-3xl">
          <table className="w-full text-left border-collapse border border-zinc-200">
            <thead className="bg-zinc-100">
              <tr>
                <th className="px-4 py-3 text-[11px] font-bold uppercase tracking-widest text-zinc-600 border border-zinc-200 w-12 text-center">Sl No.</th>
                <th className="px-4 py-3 text-[11px] font-bold uppercase tracking-widest text-zinc-600 border border-zinc-200">Category Name</th>
                <th className="px-4 py-3 text-[11px] font-bold uppercase tracking-widest text-zinc-600 border border-zinc-200 text-center w-24">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-200">
              {categories.map((cat, index) => (
                <tr key={cat._id} className="hover:bg-zinc-50 transition-colors">
                  <td className="px-4 py-2 text-sm font-medium text-zinc-700 border border-zinc-200 text-center">{index + 1}</td>
                  <td className="px-4 py-2 text-sm font-bold text-zinc-900 border border-zinc-200">{cat.name}</td>
                  <td className="px-4 py-2 border border-zinc-200 text-center">
                    <button onClick={() => handleDeleteCategory(cat._id)} className="p-1.5 bg-zinc-100 text-zinc-600 rounded hover:bg-rose-100 hover:text-rose-700 transition-colors"><CiTrash size={18} /></button>
                  </td>
                </tr>
              ))}
              {categories.length === 0 && (
                <tr><td colSpan="3" className="p-8 text-center text-zinc-500 font-bold border border-zinc-200">No categories added.</td></tr>
              )}
            </tbody>
          </table>
        </div>
      )}

      {/* Room Modal */}
      {isRoomModalOpen && (
        <div className="fixed inset-0 z-50 flex items-start justify-center p-4 bg-zinc-900/60 backdrop-blur-sm overflow-y-auto pt-10 pb-10">
          <div className="bg-white rounded-[32px] sm:rounded-[40px] w-full max-w-3xl overflow-hidden shadow-2xl animate-scale-up my-8">
            <div className="p-6 sm:p-10">
              <div className="flex justify-between items-start mb-8">
                <div>
                  <h3 className="text-xl sm:text-2xl font-black text-zinc-900">{editingRoomId ? 'Edit' : 'Add New'} <span className="text-amber-600">Room</span></h3>
                  <p className="text-zinc-500 font-medium text-sm">Fill in the room parameters below.</p>
                </div>
                <button onClick={() => setIsRoomModalOpen(false)} className="text-zinc-400 hover:text-zinc-600 p-1">
                  <CiCirclePlus size={32} className="rotate-45" />
                </button>
              </div>

              {error && <div className="mb-6 p-4 bg-rose-50 text-rose-600 rounded text-sm font-bold border border-rose-100">{error}</div>}

              <form onSubmit={handleRoomSubmit} className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
                <div className="space-y-2">
                  <label className="text-xs font-black text-zinc-400 uppercase tracking-widest">Room Number</label>
                  <input type="text" name="roomNumber" required value={roomForm.roomNumber} onChange={handleRoomInputChange} className="w-full px-5 py-3.5 bg-zinc-50 border border-zinc-200 rounded font-bold text-sm" />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-black text-zinc-400 uppercase tracking-widest">Category</label>
                  <select name="category" required value={roomForm.category} onChange={handleRoomInputChange} className="w-full px-5 py-3.5 bg-zinc-50 border border-zinc-200 rounded font-bold text-sm appearance-none">
                    {categories.map(c => (
                      <option key={c._id} value={c._id}>{c.name}</option>
                    ))}
                  </select>
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-black text-zinc-400 uppercase tracking-widest">Bed Type</label>
                  <select name="roomType" value={roomForm.roomType} onChange={handleRoomInputChange} className="w-full px-5 py-3.5 bg-zinc-50 border border-zinc-200 rounded font-bold text-sm appearance-none">
                    <option value="Single">Single</option>
                    <option value="Double">Double</option>
                    <option value="King">King</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-black text-zinc-400 uppercase tracking-widest">Floor Number</label>
                  <input type="text" name="floorNumber" required value={roomForm.floorNumber} onChange={handleRoomInputChange} className="w-full px-5 py-3.5 bg-zinc-50 border border-zinc-200 rounded font-bold text-sm" />
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-black text-zinc-400 uppercase tracking-widest">AC / Non-AC</label>
                  <select name="acType" value={roomForm.acType} onChange={handleRoomInputChange} className="w-full px-5 py-3.5 bg-zinc-50 border border-zinc-200 rounded font-bold text-sm appearance-none">
                    <option value="AC">AC</option>
                    <option value="Non-AC">Non-AC</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-black text-zinc-400 uppercase tracking-widest">Price (₹/night)</label>
                  <input type="number" name="price" required value={roomForm.price} onChange={handleRoomInputChange} className="w-full px-5 py-3.5 bg-zinc-50 border border-zinc-200 rounded font-bold text-sm" />
                </div>

                <div className="space-y-2 sm:col-span-2">
                  <label className="text-xs font-black text-zinc-400 uppercase tracking-widest">Amenities (comma-separated)</label>
                  <input type="text" name="amenities" placeholder="e.g. WiFi, TV, Balcony, Minibar" value={roomForm.amenities} onChange={handleRoomInputChange} className="w-full px-5 py-3.5 bg-zinc-50 border border-zinc-200 rounded font-bold text-sm" />
                </div>

                <div className="space-y-2 sm:col-span-2">
                  <label className="text-xs font-black text-zinc-400 uppercase tracking-widest">Description</label>
                  <textarea name="description" rows="3" value={roomForm.description} onChange={handleRoomInputChange} className="w-full px-5 py-3.5 bg-zinc-50 border border-zinc-200 rounded font-bold text-sm resize-none"></textarea>
                </div>

                <div className="space-y-2 sm:col-span-2">
                  <label className="text-xs font-black text-zinc-400 uppercase tracking-widest">Upload Room Images</label>
                  <input type="file" multiple accept="image/*" onChange={(e) => setRoomImages(e.target.files)} className="w-full px-5 py-3 bg-zinc-50 border border-zinc-200 rounded text-sm" />
                </div>

                <div className="space-y-2 sm:col-span-2">
                  <label className="text-xs font-black text-zinc-400 uppercase tracking-widest">Status</label>
                  <select name="status" value={roomForm.status} onChange={handleRoomInputChange} className="w-full px-5 py-3.5 bg-zinc-50 border border-zinc-200 rounded font-bold text-sm appearance-none">
                    <option value="Available">Available</option>
                    <option value="Unavailable">Unavailable</option>
                    <option value="Maintenance">Maintenance</option>
                  </select>
                </div>

                <div className="sm:col-span-2 pt-6">
                  <button type="submit" className="w-full bg-zinc-900 hover:bg-black text-white py-5 rounded font-black uppercase tracking-widest shadow-xl active:scale-[0.98] transition-all">
                    Save Room Details
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}

      {/* Category Modal */}
      {isCategoryModalOpen && (
        <div className="fixed inset-0 z-50 flex items-start justify-center p-4 bg-zinc-900/60 backdrop-blur-sm overflow-y-auto pt-10 pb-10">
          <div className="bg-white rounded-[32px] sm:rounded-[40px] w-full max-w-md p-6 sm:p-10 shadow-2xl animate-scale-up">
            <div className="flex justify-between items-start mb-8">
              <h3 className="text-xl sm:text-2xl font-black text-zinc-900">Add <span className="text-amber-600">Category</span></h3>
              <button onClick={() => setIsCategoryModalOpen(false)} className="text-zinc-400 hover:text-zinc-600"><CiCirclePlus size={32} className="rotate-45" /></button>
            </div>
            <form onSubmit={handleCategorySubmit} className="space-y-6">
              <div className="space-y-2">
                <label className="text-xs font-black text-zinc-400 uppercase tracking-widest">Category Name</label>
                <input type="text" placeholder="e.g. Deluxe Suite" required value={categoryName} onChange={(e) => setCategoryName(e.target.value)} className="w-full px-5 py-4 bg-zinc-50 border border-zinc-200 rounded font-bold text-sm" />
              </div>
              <button type="submit" className="w-full bg-zinc-900 hover:bg-black text-white py-4 rounded font-black uppercase tracking-widest">Save Category</button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default RoomManagement;
