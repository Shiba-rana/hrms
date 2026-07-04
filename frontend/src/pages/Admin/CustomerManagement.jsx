import { useState, useEffect } from 'react';
import { 
  CiUser, 
  CiSearch, 
  CiViewList, 
  CiNoWaitingSign, 
  CiCircleCheck,
  CiMail,
  CiPhone,
  CiLocationOn
} from 'react-icons/ci';
import API from '../../utils/api';

const CustomerManagement = () => {
  const [customers, setCustomers] = useState([]);
  const [search, setSearch] = useState('');
  const [pagination, setPagination] = useState({ page: 1, total: 0, pages: 1 });

  useEffect(() => {
    async function fetchCustomers() {
      try {
        const { data } = await API.get(`/auth/customers?page=${pagination.page}&search=${search}`);
        if (data.success) {
          setCustomers(data.data.customers);
          setPagination(prev => ({ ...prev, ...data.data.pagination }));
        }
      } catch (err) {
        console.error("Error fetching customers:", err);
      }
    }
    fetchCustomers();
  }, [pagination.page, search]);

  const handleToggleStatus = async (id, currentStatus) => {
    try {
      const { data } = await API.put(`/auth/customers/${id}/status`, { isActive: !currentStatus });
      if (data.success) {
        setCustomers(customers.map(c => c._id === id ? { ...c, isActive: !currentStatus } : c));
      }
    } catch (err) {
      console.error("Error updating status:", err);
    }
  };

  return (
    <div className="space-y-8 animate-fade-in-up">
      <div>
        <h2 className="text-3xl font-black text-zinc-900">Customer <span className="text-amber-600">Base</span></h2>
        <p className="text-zinc-500 font-medium">View and manage all registered customers in the system.</p>
      </div>

      <div className="bg-white rounded-md shadow-sm border border-zinc-100 overflow-hidden">
        <div className="p-6 sm:p-8 border-b border-zinc-50 flex items-center justify-between">
          <div className="relative w-full max-w-md">
            <CiSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-400" size={20} />
            <input 
              type="text" 
              placeholder="Search by name, email or mobile..." 
              value={search}
              onChange={(e) => { setSearch(e.target.value); setPagination({ ...pagination, page: 1 }); }}
              className="w-full pl-12 pr-4 py-3 bg-zinc-50 border border-zinc-200 rounded focus:outline-none focus:ring-2 focus:ring-amber-500/20 text-sm"
            />
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse border border-zinc-200">
            <thead className="bg-zinc-100">
              <tr>
                <th className="px-4 py-3 text-[11px] font-bold uppercase tracking-widest text-zinc-600 border border-zinc-200 w-12 text-center whitespace-nowrap">Sl No.</th>
                <th className="px-4 py-3 text-[11px] font-bold uppercase tracking-widest text-zinc-600 border border-zinc-200 whitespace-nowrap">Customer</th>
                <th className="px-4 py-3 text-[11px] font-bold uppercase tracking-widest text-zinc-600 border border-zinc-200 whitespace-nowrap">Contact Details</th>
                <th className="px-4 py-3 text-[11px] font-bold uppercase tracking-widest text-zinc-600 border border-zinc-200 whitespace-nowrap">Address</th>
                <th className="px-4 py-3 text-[11px] font-bold uppercase tracking-widest text-zinc-600 border border-zinc-200 whitespace-nowrap text-center">Status</th>
                <th className="px-4 py-3 text-[11px] font-bold uppercase tracking-widest text-zinc-600 border border-zinc-200 whitespace-nowrap text-center w-24">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-200">
              {customers.map((customer, index) => (
                <tr key={customer._id} className="hover:bg-zinc-50 transition-colors">
                  <td className="px-4 py-2 text-sm font-medium text-zinc-700 border border-zinc-200 text-center">{index + 1}</td>
                  <td className="px-4 py-2 border border-zinc-200 whitespace-nowrap">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded bg-zinc-100 flex items-center justify-center text-zinc-400 shrink-0 border border-zinc-200">
                        <CiUser size={18} />
                      </div>
                      <div>
                        <p className="text-sm font-bold text-zinc-900">{customer.fullName}</p>
                        <p className="text-[10px] text-zinc-500 font-medium">Joined {new Date(customer.createdAt).toLocaleDateString()}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-2 border border-zinc-200 whitespace-nowrap">
                    <div className="space-y-1">
                      <p className="text-sm font-bold text-zinc-700 flex items-center gap-1">
                        <CiMail size={14} className="text-amber-600 shrink-0" /> {customer.email}
                      </p>
                      <p className="text-[10px] text-zinc-500 flex items-center gap-1">
                        <CiPhone size={14} className="text-amber-600 shrink-0" /> {customer.phoneNumber || 'N/A'}
                      </p>
                    </div>
                  </td>
                  <td className="px-4 py-2 border border-zinc-200">
                    <p className="text-sm text-zinc-600 flex items-center gap-1 max-w-xs truncate">
                      <CiLocationOn size={14} className="text-amber-600 shrink-0" /> {customer.address || 'No address provided'}
                    </p>
                  </td>
                  <td className="px-4 py-2 border border-zinc-200 text-center whitespace-nowrap">
                    <span className={`px-2 py-1 rounded text-[10px] font-bold uppercase tracking-widest ${
                      customer.isActive ? 'bg-emerald-100 text-emerald-700' : 'bg-rose-100 text-rose-700'
                    }`}>
                      {customer.isActive ? 'Active' : 'Blocked'}
                    </span>
                  </td>
                  <td className="px-4 py-2 border border-zinc-200 text-center whitespace-nowrap">
                    <div className="flex justify-center gap-1">
                      <button className="p-1.5 bg-zinc-100 text-zinc-600 rounded hover:bg-amber-100 hover:text-amber-700 transition-colors" title="View Details">
                        <CiViewList size={18} />
                      </button>
                      <button 
                        onClick={() => handleToggleStatus(customer._id, customer.isActive)}
                        className={`p-1.5 rounded transition-colors ${customer.isActive ? 'bg-zinc-100 text-zinc-600 hover:bg-rose-100 hover:text-rose-700' : 'bg-zinc-100 text-zinc-600 hover:bg-emerald-100 hover:text-emerald-700'}`}
                        title={customer.isActive ? 'Block Customer' : 'Activate Customer'}
                      >
                        {customer.isActive ? <CiNoWaitingSign size={18} /> : <CiCircleCheck size={18} />}
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
              {customers.length === 0 && (
                <tr><td colSpan="6" className="p-8 text-center text-zinc-500 font-bold border border-zinc-200">No customers found.</td></tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        {pagination.pages > 1 && (
          <div className="p-8 border-t border-zinc-50 flex justify-between items-center">
            <p className="text-xs font-bold text-zinc-400">Showing page {pagination.page} of {pagination.pages}</p>
            <div className="flex gap-2">
              <button 
                disabled={pagination.page === 1}
                onClick={() => setPagination({ ...pagination, page: pagination.page - 1 })}
                className="px-4 py-2 border border-zinc-200 rounded text-xs font-bold disabled:opacity-50"
              >
                Previous
              </button>
              <button 
                disabled={pagination.page === pagination.pages}
                onClick={() => setPagination({ ...pagination, page: pagination.page + 1 })}
                className="px-4 py-2 bg-zinc-900 text-white rounded text-xs font-bold disabled:opacity-50"
              >
                Next
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default CustomerManagement;
