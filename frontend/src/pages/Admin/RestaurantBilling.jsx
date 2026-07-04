import { useState, useEffect } from 'react';
import { CiSearch, CiViewList, CiExport } from 'react-icons/ci';
import API from '../../utils/api';

const RestaurantBilling = () => {
  const [invoices, setInvoices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');

  useEffect(() => {
    fetchInvoices();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [search]);

  async function fetchInvoices() {
    setLoading(true);
    try {
      const { data } = await API.get(`/restaurant/restaurant-invoices?search=${search}`);
      if (data.success) setInvoices(data.data || []);
    } catch (err) {
      console.error("Error fetching restaurant invoices:", err);
    } finally {
      setLoading(false);
    }
  }

  const updatePaymentStatus = async (id, status) => {
    try {
      const { data } = await API.put(`/restaurant/restaurant-invoices/${id}/status`, { paymentStatus: status });
      if (data.success) {
        fetchInvoices();
      }
    } catch (err) {
      alert(err.response?.data?.message || 'Update failed');
    }
  };

  return (
    <div className="space-y-8 animate-fade-in-up">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h2 className="text-2xl sm:text-3xl font-black text-zinc-900">Restaurant <span className="text-amber-600">Billing</span></h2>
          <p className="text-zinc-500 font-medium text-sm sm:text-base">Manage restaurant invoices, taxes, and payments.</p>
        </div>
      </div>

      <div className="bg-white rounded-md shadow-sm border border-zinc-100 overflow-hidden">
        <div className="p-6 sm:p-8 border-b border-zinc-50 flex items-center justify-between">
          <div className="relative w-full max-w-md">
            <CiSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-400" size={20} />
            <input 
              type="text" 
              placeholder="Search by Bill No or Customer..." 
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
                  <th className="px-4 py-3 text-[11px] font-bold uppercase tracking-widest text-zinc-600 border border-zinc-200 whitespace-nowrap">Bill Info</th>
                  <th className="px-4 py-3 text-[11px] font-bold uppercase tracking-widest text-zinc-600 border border-zinc-200 whitespace-nowrap">Customer Details</th>
                  <th className="px-4 py-3 text-[11px] font-bold uppercase tracking-widest text-zinc-600 border border-zinc-200 whitespace-nowrap">Order Info</th>
                  <th className="px-4 py-3 text-[11px] font-bold uppercase tracking-widest text-zinc-600 border border-zinc-200 whitespace-nowrap text-right">Amount (₹)</th>
                  <th className="px-4 py-3 text-[11px] font-bold uppercase tracking-widest text-zinc-600 border border-zinc-200 whitespace-nowrap text-center">Status & Mode</th>
                  <th className="px-4 py-3 text-[11px] font-bold uppercase tracking-widest text-zinc-600 border border-zinc-200 whitespace-nowrap text-center w-24">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-200">
                {invoices.map((inv, index) => (
                  <tr key={inv._id} className="hover:bg-zinc-50 transition-colors">
                    <td className="px-4 py-2 text-sm font-medium text-zinc-700 border border-zinc-200 text-center">{index + 1}</td>
                    <td className="px-4 py-2 border border-zinc-200 whitespace-nowrap">
                      <p className="text-sm font-black text-zinc-900">BILL: {inv.billNumber}</p>
                      <p className="text-[10px] text-zinc-500">Order: {inv.orderId}</p>
                      <p className="text-[10px] text-zinc-400 mt-1">{new Date(inv.createdAt).toLocaleString()}</p>
                    </td>
                    <td className="px-4 py-2 border border-zinc-200 whitespace-nowrap">
                      <p className="text-sm font-bold text-zinc-900">{inv.customerName}</p>
                      <p className="text-[10px] text-zinc-500">{inv.customerMobile}</p>
                    </td>
                    <td className="px-4 py-2 border border-zinc-200 whitespace-nowrap">
                      <p className="text-[11px] font-bold text-zinc-700">Type: {inv.orderType || 'Dine-in'}</p>
                      {inv.tableNumber && <p className="text-[10px] text-zinc-500">Table: {inv.tableNumber}</p>}
                      {inv.roomNumber && <p className="text-[10px] text-zinc-500">Room: {inv.roomNumber}</p>}
                      <p className="text-[10px] font-medium text-zinc-500 mt-1">{inv.billItems?.length || 0} items</p>
                    </td>
                    <td className="px-4 py-2 border border-zinc-200 text-right whitespace-nowrap">
                      <p className="text-[10px] text-zinc-500">Sub: ₹{inv.subtotal}</p>
                      <p className="text-[10px] text-zinc-500">Tax/SC: ₹{Number(inv.taxAmount) + Number(inv.serviceCharge)}</p>
                      {inv.discountAmount > 0 && <p className="text-[10px] text-rose-500">- ₹{inv.discountAmount}</p>}
                      <p className="text-sm font-black text-emerald-600 mt-1">Total: ₹{inv.totalAmount}</p>
                      {inv.isSplitBill && <p className="text-[9px] font-bold text-amber-600 uppercase tracking-widest mt-1">Split Bill</p>}
                    </td>
                    <td className="px-4 py-2 border border-zinc-200 text-center">
                      <select 
                        value={inv.paymentStatus}
                        onChange={(e) => updatePaymentStatus(inv._id, e.target.value)}
                        className={`text-[10px] font-bold uppercase tracking-widest px-2 py-1 border border-zinc-200 rounded focus:outline-none appearance-none cursor-pointer mb-1 ${
                          inv.paymentStatus === 'Paid' ? 'bg-emerald-100 text-emerald-700' : 'bg-rose-100 text-rose-700'
                        }`}
                      >
                        <option value="Pending">Pending</option>
                        <option value="Paid">Paid</option>
                      </select>
                      <p className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest">{inv.paymentMode}</p>
                    </td>
                    <td className="px-4 py-2 border border-zinc-200 text-center whitespace-nowrap">
                      <div className="flex justify-center gap-1">
                        <button className="p-1.5 bg-zinc-100 text-zinc-600 rounded hover:bg-amber-100 hover:text-amber-700 transition-colors" title="View Bill Details">
                          <CiViewList size={18} />
                        </button>
                        <button className="p-1.5 bg-zinc-100 text-zinc-600 rounded hover:bg-blue-100 hover:text-blue-700 transition-colors" title="Print Invoice">
                          <CiExport size={18} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
                {invoices.length === 0 && (
                  <tr>
                    <td colSpan="7" className="p-8 text-center text-zinc-500 font-bold border border-zinc-200">
                      No restaurant invoices found.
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

export default RestaurantBilling;
