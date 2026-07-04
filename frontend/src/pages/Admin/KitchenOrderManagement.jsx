import { useState, useEffect } from 'react';
import { CiSearch, CiViewList, CiExport } from 'react-icons/ci';
import API from '../../utils/api';

const KitchenOrderManagement = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');

  useEffect(() => {
    fetchOrders();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [search]);

  async function fetchOrders() {
    setLoading(true);
    try {
      const { data } = await API.get(`/restaurant/kitchen-orders?search=${search}`);
      if (data.success) setOrders(data.data || []);
    } catch (err) {
      console.error("Error fetching KOTs:", err);
    } finally {
      setLoading(false);
    }
  }

  const updateKOTStatus = async (id, status) => {
    try {
      const { data } = await API.put(`/restaurant/kitchen-orders/${id}/status`, { kotStatus: status });
      if (data.success) {
        fetchOrders();
      }
    } catch (err) {
      alert(err.response?.data?.message || 'Update failed');
    }
  };

  return (
    <div className="space-y-8 animate-fade-in-up">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h2 className="text-2xl sm:text-3xl font-black text-zinc-900">Kitchen <span className="text-amber-600">Orders (KOT)</span></h2>
          <p className="text-zinc-500 font-medium text-sm sm:text-base">Manage food preparation orders for the kitchen.</p>
        </div>
      </div>

      <div className="bg-white rounded-md shadow-sm border border-zinc-100 overflow-hidden">
        <div className="p-6 sm:p-8 border-b border-zinc-50 flex items-center justify-between">
          <div className="relative w-full max-w-md">
            <CiSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-400" size={20} />
            <input 
              type="text" 
              placeholder="Search by KOT number or customer..." 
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
                  <th className="px-4 py-3 text-[11px] font-bold uppercase tracking-widest text-zinc-600 border border-zinc-200 whitespace-nowrap">Order Info</th>
                  <th className="px-4 py-3 text-[11px] font-bold uppercase tracking-widest text-zinc-600 border border-zinc-200 whitespace-nowrap">Customer Info</th>
                  <th className="px-4 py-3 text-[11px] font-bold uppercase tracking-widest text-zinc-600 border border-zinc-200 whitespace-nowrap min-w-[200px]">Food Items</th>
                  <th className="px-4 py-3 text-[11px] font-bold uppercase tracking-widest text-zinc-600 border border-zinc-200 whitespace-nowrap text-center">Status</th>
                  <th className="px-4 py-3 text-[11px] font-bold uppercase tracking-widest text-zinc-600 border border-zinc-200 whitespace-nowrap text-center w-24">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-200">
                {orders.map((order, index) => (
                  <tr key={order._id} className="hover:bg-zinc-50 transition-colors">
                    <td className="px-4 py-2 text-sm font-medium text-zinc-700 border border-zinc-200 text-center">{index + 1}</td>
                    <td className="px-4 py-2 border border-zinc-200 whitespace-nowrap">
                      <p className="text-sm font-black text-zinc-900">KOT: {order.kotNumber}</p>
                      <p className="text-[10px] font-bold text-amber-600">{order.orderType}</p>
                      {order.orderType === 'Dine-in' && <p className="text-[10px] text-zinc-500">Table: {order.tableNumber}</p>}
                      {order.orderType === 'Room Service' && <p className="text-[10px] text-zinc-500">Room: {order.roomNumber}</p>}
                      <p className="text-[10px] text-zinc-400 mt-1">{new Date(order.createdAt).toLocaleString()}</p>
                    </td>
                    <td className="px-4 py-2 border border-zinc-200 whitespace-nowrap">
                      <p className="text-sm font-bold text-zinc-900">{order.customerName}</p>
                      <p className="text-[10px] text-zinc-500">{order.customerMobile}</p>
                    </td>
                    <td className="px-4 py-2 border border-zinc-200">
                      <ul className="list-disc pl-4 text-xs text-zinc-700">
                        {order.foodItems?.map((item, i) => (
                          <li key={i}>
                            <span className="font-bold">{item.name}</span> x {item.quantity}
                            {item.specialInstructions && <span className="block text-[10px] text-zinc-500 italic">Note: {item.specialInstructions}</span>}
                          </li>
                        ))}
                      </ul>
                    </td>
                    <td className="px-4 py-2 border border-zinc-200 text-center">
                      <select 
                        value={order.kotStatus}
                        onChange={(e) => updateKOTStatus(order._id, e.target.value)}
                        className={`text-[10px] font-bold uppercase tracking-widest px-2 py-1 border border-zinc-200 rounded focus:outline-none appearance-none cursor-pointer ${
                          order.kotStatus === 'Preparing' ? 'bg-amber-100 text-amber-700' :
                          order.kotStatus === 'Ready' ? 'bg-blue-100 text-blue-700' :
                          order.kotStatus === 'Served' ? 'bg-emerald-100 text-emerald-700' : 'bg-zinc-100 text-zinc-700'
                        }`}
                      >
                        <option value="Pending">Pending</option>
                        <option value="Preparing">Preparing</option>
                        <option value="Ready">Ready</option>
                        <option value="Served">Served</option>
                      </select>
                      {order.assignedChef && <p className="text-[9px] text-zinc-400 mt-1">Chef: {order.assignedChef}</p>}
                    </td>
                    <td className="px-4 py-2 border border-zinc-200 text-center whitespace-nowrap">
                      <div className="flex justify-center gap-1">
                        <button className="p-1.5 bg-zinc-100 text-zinc-600 rounded hover:bg-amber-100 hover:text-amber-700 transition-colors" title="View Details">
                          <CiViewList size={18} />
                        </button>
                        <button className="p-1.5 bg-zinc-100 text-zinc-600 rounded hover:bg-blue-100 hover:text-blue-700 transition-colors" title="Print KOT">
                          <CiExport size={18} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
                {orders.length === 0 && (
                  <tr>
                    <td colSpan="6" className="p-8 text-center text-zinc-500 font-bold border border-zinc-200">
                      No kitchen orders found.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </div>
  );
};

export default KitchenOrderManagement;
