import { useState, useEffect } from 'react';
import { CiSearch, CiCirclePlus, CiTrash } from 'react-icons/ci';
import API from '../../utils/api';

const RestaurantInventory = () => {
  const [inventory, setInventory] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [search, setSearch] = useState('');
  
  const [formData, setFormData] = useState({
    itemName: '',
    category: 'Vegetables',
    quantity: '',
    minimumStockAlert: '',
    supplierDetails: '',
    purchaseDate: new Date().toISOString().split('T')[0],
    expiryDate: '',
    price: '',
    status: 'Available'
  });
  
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  useEffect(() => {
    fetchInventory();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [search]);

  async function fetchInventory() {
    setLoading(true);
    try {
      const { data } = await API.get(`/restaurant/inventory?search=${search}`);
      if (data.success) setInventory(data.data || []);
    } catch (err) {
      console.error("Error fetching restaurant inventory:", err);
    } finally {
      setLoading(false);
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
      const { data } = await API.post('/restaurant/inventory', formData);
      if (data.success) {
        setSuccess('Inventory item added successfully!');
        setIsModalOpen(false);
        setFormData({
          itemName: '', category: 'Vegetables', quantity: '', minimumStockAlert: '', supplierDetails: '', purchaseDate: new Date().toISOString().split('T')[0], expiryDate: '', price: '', status: 'Available'
        });
        fetchInventory();
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to add item');
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this inventory item?")) return;
    try {
      const { data } = await API.delete(`/restaurant/inventory/${id}`);
      if (data.success) {
        setSuccess('Item deleted');
        fetchInventory();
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
          <h2 className="text-2xl sm:text-3xl font-black text-zinc-900">Restaurant <span className="text-amber-600">Inventory</span></h2>
          <p className="text-zinc-500 font-medium text-sm sm:text-base">Manage restaurant stock, grocery, and packaging items.</p>
        </div>
        
        <button 
          onClick={() => setIsModalOpen(true)}
          className="flex items-center gap-2 bg-amber-600 hover:bg-amber-700 text-white px-5 py-3 rounded font-bold shadow-lg shadow-amber-900/10 active:scale-95 transition-all text-sm justify-center"
        >
          <CiCirclePlus size={24} />
          Add Item
        </button>
      </div>

      <div className="bg-white rounded-md shadow-sm border border-zinc-100 overflow-hidden">
        <div className="p-6 sm:p-8 border-b border-zinc-50 flex items-center justify-between">
          <div className="relative w-full max-w-md">
            <CiSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-400" size={20} />
            <input 
              type="text" 
              placeholder="Search inventory items..." 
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
                  <th className="px-4 py-3 text-[11px] font-bold uppercase tracking-widest text-zinc-600 border border-zinc-200 whitespace-nowrap">Item Details</th>
                  <th className="px-4 py-3 text-[11px] font-bold uppercase tracking-widest text-zinc-600 border border-zinc-200 whitespace-nowrap">Quantity</th>
                  <th className="px-4 py-3 text-[11px] font-bold uppercase tracking-widest text-zinc-600 border border-zinc-200 whitespace-nowrap">Supplier</th>
                  <th className="px-4 py-3 text-[11px] font-bold uppercase tracking-widest text-zinc-600 border border-zinc-200 whitespace-nowrap">Dates</th>
                  <th className="px-4 py-3 text-[11px] font-bold uppercase tracking-widest text-zinc-600 border border-zinc-200 whitespace-nowrap text-right">Price</th>
                  <th className="px-4 py-3 text-[11px] font-bold uppercase tracking-widest text-zinc-600 border border-zinc-200 whitespace-nowrap text-center">Status</th>
                  <th className="px-4 py-3 text-[11px] font-bold uppercase tracking-widest text-zinc-600 border border-zinc-200 whitespace-nowrap text-center w-24">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-200">
                {inventory.map((item, index) => (
                  <tr key={item._id} className="hover:bg-zinc-50 transition-colors">
                    <td className="px-4 py-2 text-sm font-medium text-zinc-700 border border-zinc-200 text-center">{index + 1}</td>
                    <td className="px-4 py-2 border border-zinc-200 whitespace-nowrap">
                      <p className="text-sm font-bold text-zinc-900">{item.itemName}</p>
                      <p className="text-[10px] text-zinc-500 uppercase tracking-widest">{item.category}</p>
                    </td>
                    <td className="px-4 py-2 border border-zinc-200 whitespace-nowrap">
                      <p className="text-sm font-black text-zinc-900">{item.quantity}</p>
                      <p className="text-[10px] text-zinc-500">Min: {item.minimumStockAlert}</p>
                    </td>
                    <td className="px-4 py-2 text-sm text-zinc-600 border border-zinc-200 max-w-[150px] truncate">{item.supplierDetails}</td>
                    <td className="px-4 py-2 border border-zinc-200 whitespace-nowrap">
                      <p className="text-[10px] text-zinc-600">Pur: {new Date(item.purchaseDate).toLocaleDateString()}</p>
                      {item.expiryDate && <p className="text-[10px] text-zinc-600">Exp: {new Date(item.expiryDate).toLocaleDateString()}</p>}
                    </td>
                    <td className="px-4 py-2 text-sm font-bold text-zinc-900 border border-zinc-200 text-right whitespace-nowrap">₹{item.price}</td>
                    <td className="px-4 py-2 border border-zinc-200 text-center whitespace-nowrap">
                      <span className={`px-2 py-1 rounded text-[10px] font-bold uppercase tracking-widest ${
                        item.status === 'Available' ? 'bg-emerald-100 text-emerald-700' :
                        item.status === 'Low Stock' ? 'bg-amber-100 text-amber-700' : 'bg-rose-100 text-rose-700'
                      }`}>{item.status}</span>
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
                {inventory.length === 0 && (
                  <tr>
                    <td colSpan="8" className="p-8 text-center text-zinc-500 font-bold border border-zinc-200">
                      No inventory items found.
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
                  <h3 className="text-xl sm:text-2xl font-black text-zinc-900">Add <span className="text-amber-600">Stock Item</span></h3>
                </div>
                <button onClick={() => setIsModalOpen(false)} className="text-zinc-400 hover:text-zinc-600 p-1">
                  <CiCirclePlus size={32} className="rotate-45" />
                </button>
              </div>

              {error && <div className="mb-6 p-4 bg-rose-50 text-rose-600 rounded text-sm font-bold border border-rose-100">{error}</div>}

              <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
                
                <div className="space-y-2 md:col-span-2">
                  <label className="text-xs font-black text-zinc-400 uppercase tracking-widest">Item Name</label>
                  <input type="text" name="itemName" required value={formData.itemName} onChange={handleInputChange} className="w-full px-5 py-3.5 bg-zinc-50 border border-zinc-200 rounded focus:ring-2 focus:ring-amber-500/20 font-bold text-sm" />
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-black text-zinc-400 uppercase tracking-widest">Category</label>
                  <select name="category" required value={formData.category} onChange={handleInputChange} className="w-full px-5 py-3.5 bg-zinc-50 border border-zinc-200 rounded focus:ring-2 focus:ring-amber-500/20 font-bold text-sm appearance-none">
                    <option value="Vegetables">Vegetables</option>
                    <option value="Grocery">Grocery</option>
                    <option value="Dairy">Dairy</option>
                    <option value="Beverages">Beverages</option>
                    <option value="Packaging">Packaging</option>
                    <option value="Meat">Meat & Seafood</option>
                    <option value="Other">Other</option>
                  </select>
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-black text-zinc-400 uppercase tracking-widest">Quantity</label>
                  <input type="number" name="quantity" required value={formData.quantity} onChange={handleInputChange} className="w-full px-5 py-3.5 bg-zinc-50 border border-zinc-200 rounded focus:ring-2 focus:ring-amber-500/20 font-bold text-sm" />
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-black text-zinc-400 uppercase tracking-widest">Min Stock Alert</label>
                  <input type="number" name="minimumStockAlert" required value={formData.minimumStockAlert} onChange={handleInputChange} className="w-full px-5 py-3.5 bg-zinc-50 border border-zinc-200 rounded focus:ring-2 focus:ring-amber-500/20 font-bold text-sm" />
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-black text-zinc-400 uppercase tracking-widest">Price (₹)</label>
                  <input type="number" name="price" required value={formData.price} onChange={handleInputChange} className="w-full px-5 py-3.5 bg-zinc-50 border border-zinc-200 rounded focus:ring-2 focus:ring-amber-500/20 font-bold text-sm" />
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-black text-zinc-400 uppercase tracking-widest">Purchase Date</label>
                  <input type="date" name="purchaseDate" required value={formData.purchaseDate} onChange={handleInputChange} className="w-full px-5 py-3.5 bg-zinc-50 border border-zinc-200 rounded focus:ring-2 focus:ring-amber-500/20 font-bold text-sm" />
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-black text-zinc-400 uppercase tracking-widest">Expiry Date</label>
                  <input type="date" name="expiryDate" value={formData.expiryDate} onChange={handleInputChange} className="w-full px-5 py-3.5 bg-zinc-50 border border-zinc-200 rounded focus:ring-2 focus:ring-amber-500/20 font-bold text-sm" />
                </div>

                <div className="space-y-2 md:col-span-2">
                  <label className="text-xs font-black text-zinc-400 uppercase tracking-widest">Supplier Details</label>
                  <input type="text" name="supplierDetails" required value={formData.supplierDetails} onChange={handleInputChange} className="w-full px-5 py-3.5 bg-zinc-50 border border-zinc-200 rounded focus:ring-2 focus:ring-amber-500/20 font-bold text-sm" />
                </div>

                <div className="space-y-2 md:col-span-2">
                  <label className="text-xs font-black text-zinc-400 uppercase tracking-widest">Status</label>
                  <select name="status" required value={formData.status} onChange={handleInputChange} className="w-full px-5 py-3.5 bg-zinc-50 border border-zinc-200 rounded focus:ring-2 focus:ring-amber-500/20 font-bold text-sm appearance-none">
                    <option value="Available">Available</option>
                    <option value="Low Stock">Low Stock</option>
                    <option value="Expired">Expired</option>
                    <option value="Out of Stock">Out of Stock</option>
                  </select>
                </div>

                <div className="md:col-span-2 pt-6">
                  <button type="submit" className="w-full bg-zinc-900 hover:bg-black text-white py-5 rounded font-black uppercase tracking-widest shadow-xl shadow-zinc-200 active:scale-[0.98] transition-all">
                    Submit Item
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

export default RestaurantInventory;
