import { useState, useEffect } from 'react';
import { 
  CiCirclePlus, 
  CiTrash, 
  CiEdit 
} from 'react-icons/ci';
import API from '../../utils/api';

const HotelInventory = () => {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);

  const [formData, setFormData] = useState({
    itemName: '',
    category: 'Room Supplies',
    quantity: '',
    supplierName: '',
    purchaseDate: new Date().toISOString().split('T')[0],
    price: '',
    status: 'Available'
  });

  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  useEffect(() => {
    fetchItems();
  }, []);

  async function fetchItems() {
    setLoading(true);
    try {
      const { data } = await API.get('/inventory/hotel');
      if (data.success) setItems(data.data || []);
    } catch (err) {
      console.error("Error fetching inventory:", err);
    } finally {
      setLoading(false);
    }
  }

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const openAddModal = () => {
    setError('');
    setEditingId(null);
    setFormData({
      itemName: '', category: 'Room Supplies', quantity: '', supplierName: '', purchaseDate: new Date().toISOString().split('T')[0], price: '', status: 'Available'
    });
    setIsModalOpen(true);
  };

  const openEditModal = (item) => {
    setError('');
    setEditingId(item._id);
    setFormData({
      itemName: item.itemName,
      category: item.category,
      quantity: item.quantity,
      supplierName: item.supplierName || '',
      purchaseDate: item.purchaseDate ? new Date(item.purchaseDate).toISOString().split('T')[0] : new Date().toISOString().split('T')[0],
      price: item.price,
      status: item.status
    });
    setIsModalOpen(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    try {
      if (editingId) {
        const { data } = await API.put(`/inventory/hotel/${editingId}`, formData);
        if (data.success) setSuccess('Item updated successfully');
      } else {
        const { data } = await API.post('/inventory/hotel', formData);
        if (data.success) setSuccess('Item added to inventory');
      }
      setIsModalOpen(false);
      fetchItems();
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to save inventory item');
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this inventory item?")) return;
    try {
      const { data } = await API.delete(`/inventory/hotel/${id}`);
      if (data.success) {
        setSuccess('Item deleted');
        fetchItems();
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
          <h2 className="text-2xl sm:text-3xl font-black text-zinc-900">Hotel Stock <span className="text-amber-600">& Supplies</span></h2>
          <p className="text-zinc-500 font-medium text-sm sm:text-base">Manage hotel inventory, track cleaning supplies, and audit stock levels.</p>
        </div>
        <button onClick={openAddModal} className="flex items-center gap-2 bg-amber-600 hover:bg-amber-700 text-white px-5 py-3 rounded font-bold shadow-lg text-sm justify-center">
          <CiCirclePlus size={24} /> Add Stock Item
        </button>
      </div>

      <div className="bg-white rounded-md shadow-sm border border-zinc-100 overflow-hidden">
        <div className="overflow-x-auto">
          {loading ? <div className="p-8 text-center text-zinc-500 font-bold">Loading stock supplies...</div> : (
            <table className="w-full text-left border-collapse border border-zinc-200">
              <thead className="bg-zinc-100">
                <tr>
                  <th className="px-4 py-3 text-[11px] font-bold uppercase tracking-widest text-zinc-600 border border-zinc-200 w-12 text-center whitespace-nowrap">Sl No.</th>
                  <th className="px-4 py-3 text-[11px] font-bold uppercase tracking-widest text-zinc-600 border border-zinc-200 whitespace-nowrap">Item Name</th>
                  <th className="px-4 py-3 text-[11px] font-bold uppercase tracking-widest text-zinc-600 border border-zinc-200 whitespace-nowrap">Category</th>
                  <th className="px-4 py-3 text-[11px] font-bold uppercase tracking-widest text-zinc-600 border border-zinc-200 whitespace-nowrap text-right">Quantity</th>
                  <th className="px-4 py-3 text-[11px] font-bold uppercase tracking-widest text-zinc-600 border border-zinc-200 whitespace-nowrap">Supplier</th>
                  <th className="px-4 py-3 text-[11px] font-bold uppercase tracking-widest text-zinc-600 border border-zinc-200 whitespace-nowrap">Purchase Date</th>
                  <th className="px-4 py-3 text-[11px] font-bold uppercase tracking-widest text-zinc-600 border border-zinc-200 whitespace-nowrap text-right">Unit Price (₹)</th>
                  <th className="px-4 py-3 text-[11px] font-bold uppercase tracking-widest text-zinc-600 border border-zinc-200 whitespace-nowrap text-center">Status</th>
                  <th className="px-4 py-3 text-[11px] font-bold uppercase tracking-widest text-zinc-600 border border-zinc-200 whitespace-nowrap text-center w-24">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-200">
                {(Array.isArray(items) ? items : []).map((item, index) => (
                  <tr key={item._id} className="hover:bg-zinc-50 transition-colors">
                    <td className="px-4 py-2 text-sm font-medium text-zinc-700 border border-zinc-200 text-center">{index + 1}</td>
                    <td className="px-4 py-2 text-sm font-bold text-zinc-900 border border-zinc-200 whitespace-nowrap">{item.itemName}</td>
                    <td className="px-4 py-2 border border-zinc-200 whitespace-nowrap">
                      <span className="text-[10px] text-zinc-500 font-bold uppercase bg-zinc-100 px-2 py-0.5 rounded border border-zinc-200">{item.category}</span>
                    </td>
                    <td className="px-4 py-2 text-sm font-black text-zinc-800 border border-zinc-200 text-right whitespace-nowrap">{item.quantity}</td>
                    <td className="px-4 py-2 text-sm font-bold text-zinc-700 border border-zinc-200 whitespace-nowrap">{item.supplierName || 'N/A'}</td>
                    <td className="px-4 py-2 text-sm text-zinc-600 border border-zinc-200 whitespace-nowrap">{new Date(item.purchaseDate).toLocaleDateString()}</td>
                    <td className="px-4 py-2 text-sm font-bold text-amber-600 border border-zinc-200 text-right whitespace-nowrap">₹{item.price}</td>
                    <td className="px-4 py-2 border border-zinc-200 text-center whitespace-nowrap">
                      <span className={`px-2 py-1 rounded text-[10px] font-bold uppercase tracking-widest ${item.status === 'Available' ? 'bg-emerald-100 text-emerald-700' : item.status === 'Low Stock' ? 'bg-amber-100 text-amber-700' : 'bg-rose-100 text-rose-700'}`}>
                        {item.status}
                      </span>
                    </td>
                    <td className="px-4 py-2 border border-zinc-200 whitespace-nowrap">
                      <div className="flex items-center justify-center gap-2">
                        <button onClick={() => openEditModal(item)} className="p-1.5 bg-zinc-100 text-zinc-600 rounded hover:bg-amber-100 hover:text-amber-700 transition-colors"><CiEdit size={18} /></button>
                        <button onClick={() => handleDelete(item._id)} className="p-1.5 bg-zinc-100 text-zinc-600 rounded hover:bg-rose-100 hover:text-rose-700 transition-colors"><CiTrash size={18} /></button>
                      </div>
                    </td>
                  </tr>
                ))}
                {items.length === 0 && <tr><td colSpan="9" className="p-8 text-center text-zinc-500 font-bold border border-zinc-200">No inventory items stocked yet.</td></tr>}
              </tbody>
            </table>
          )}
        </div>
      </div>

      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-start justify-center p-4 bg-zinc-900/60 backdrop-blur-sm overflow-y-auto">
          <div className="bg-white rounded-[32px] sm:rounded-[40px] w-full max-w-lg p-6 sm:p-10 shadow-2xl animate-scale-up my-8">
            <div className="flex justify-between items-start mb-8">
              <h3 className="text-xl sm:text-2xl font-black text-zinc-900">{editingId ? 'Edit' : 'Add Stock'} <span className="text-amber-600">Item</span></h3>
              <button onClick={() => setIsModalOpen(false)} className="text-zinc-400"><CiCirclePlus size={32} className="rotate-45" /></button>
            </div>
            {error && <div className="mb-6 p-4 bg-rose-50 text-rose-600 rounded text-sm font-bold border border-rose-100">{error}</div>}

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-2">
                <label className="text-xs font-black text-zinc-400 uppercase tracking-widest">Item Name</label>
                <input type="text" name="itemName" required placeholder="e.g. White Bath Towels, Bleach" value={formData.itemName} onChange={handleInputChange} className="w-full px-5 py-3.5 bg-zinc-50 border border-zinc-200 rounded font-bold text-sm" />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-black text-zinc-400 uppercase tracking-widest">Category</label>
                <select name="category" value={formData.category} onChange={handleInputChange} className="w-full px-5 py-3.5 bg-zinc-50 border border-zinc-200 rounded font-bold text-sm appearance-none cursor-pointer">
                  <option value="Room Supplies">Room Supplies</option>
                  <option value="Cleaning Supplies">Cleaning Supplies</option>
                  <option value="Bathroom Items">Bathroom Items</option>
                  <option value="Laundry Items">Laundry Items</option>
                  <option value="Maintenance Items">Maintenance Items</option>
                </select>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-xs font-black text-zinc-400 uppercase tracking-widest">Quantity</label>
                  <input type="number" name="quantity" required value={formData.quantity} onChange={handleInputChange} className="w-full px-5 py-3.5 bg-zinc-50 border border-zinc-200 rounded font-bold text-sm" />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-black text-zinc-400 uppercase tracking-widest">Unit Price (₹)</label>
                  <input type="number" name="price" required value={formData.price} onChange={handleInputChange} className="w-full px-5 py-3.5 bg-zinc-50 border border-zinc-200 rounded font-bold text-sm" />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-xs font-black text-zinc-400 uppercase tracking-widest">Supplier Name</label>
                <input type="text" name="supplierName" placeholder="e.g. Metro Wholesale" value={formData.supplierName} onChange={handleInputChange} className="w-full px-5 py-3.5 bg-zinc-50 border border-zinc-200 rounded font-bold text-sm" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-xs font-black text-zinc-400 uppercase tracking-widest">Purchase Date</label>
                  <input type="date" name="purchaseDate" value={formData.purchaseDate} onChange={handleInputChange} className="w-full px-5 py-3.5 bg-zinc-50 border border-zinc-200 rounded font-bold text-sm" />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-black text-zinc-400 uppercase tracking-widest">Status</label>
                  <select name="status" value={formData.status} onChange={handleInputChange} className="w-full px-5 py-3.5 bg-zinc-50 border border-zinc-200 rounded font-bold text-sm appearance-none cursor-pointer">
                    <option value="Available">Available</option>
                    <option value="Low Stock">Low Stock</option>
                    <option value="Out of Stock">Out of Stock</option>
                  </select>
                </div>
              </div>
              <div className="pt-4">
                <button type="submit" className="w-full bg-zinc-900 hover:bg-black text-white py-4 rounded font-black uppercase tracking-widest shadow-xl">Save Stock Item</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default HotelInventory;
