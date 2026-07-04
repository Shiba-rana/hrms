import { useState, useEffect } from 'react';
import { 
  CiBoxList, 
  CiUser,
  CiViewList
} from 'react-icons/ci';
import API from '../../utils/api';

const ActivityLogs = () => {
  const [logs, setLogs] = useState([]);
  const [filters, setFilters] = useState({
    activityType: '',
    fromDate: '',
    toDate: ''
  });

  useEffect(() => {
    const fetchLogs = async () => {
      try {
        const { activityType, fromDate, toDate } = filters;
        const { data } = await API.get(`/reports/activity-logs?activityType=${activityType}&fromDate=${fromDate}&toDate=${toDate}`);
        if (data.success) setLogs(data.data);
      } catch (err) {
        console.error("Error fetching activity logs:", err);
      }
    };

    fetchLogs();
  }, [filters]);

  const handleFilterChange = (e) => {
    const { name, value } = e.target;
    setFilters(prev => ({ ...prev, [name]: value }));
  };

  const getActivityColor = (type) => {
    switch (type) {
      case 'Login': return 'bg-blue-100 text-blue-600';
      case 'Add': return 'bg-emerald-100 text-emerald-600';
      case 'Edit': return 'bg-amber-100 text-amber-600';
      case 'Delete': return 'bg-rose-100 text-rose-600';
      case 'Confirm Booking': return 'bg-emerald-500 text-white';
      case 'Cancel Booking': return 'bg-rose-500 text-white';
      default: return 'bg-zinc-100 text-zinc-600';
    }
  };

  return (
    <div className="space-y-8 animate-fade-in-up">
      <div>
        <h2 className="text-3xl font-black text-zinc-900">Activity <span className="text-amber-600">Audit Trail</span></h2>
        <p className="text-zinc-500 font-medium">Monitor all administrative actions and security events across the platform.</p>
      </div>

      {/* Filters */}
      <div className="bg-white p-6 rounded-[32px] shadow-sm border border-zinc-100 flex flex-wrap items-end gap-6">
        <div className="space-y-2">
          <label className="text-[10px] font-black uppercase tracking-widest text-zinc-400">Activity Type</label>
          <select 
            name="activityType"
            value={filters.activityType}
            onChange={handleFilterChange}
            className="w-48 px-4 py-3 bg-zinc-50 border border-zinc-200 rounded focus:outline-none focus:ring-2 focus:ring-amber-500/20 font-bold text-sm appearance-none cursor-pointer"
          >
            <option value="">All Activities</option>
            <option value="Login">Login</option>
            <option value="Add">Add</option>
            <option value="Edit">Edit</option>
            <option value="Delete">Delete</option>
            <option value="Confirm Booking">Confirm Booking</option>
            <option value="Cancel Booking">Cancel Booking</option>
          </select>
        </div>
        <div className="space-y-2">
          <label className="text-[10px] font-black uppercase tracking-widest text-zinc-400">From Date</label>
          <input 
            type="date" 
            name="fromDate"
            value={filters.fromDate}
            onChange={handleFilterChange}
            className="w-full px-4 py-3 bg-zinc-50 border border-zinc-200 rounded focus:outline-none focus:ring-2 focus:ring-amber-500/20 font-bold text-sm"
          />
        </div>
        <div className="space-y-2">
          <label className="text-[10px] font-black uppercase tracking-widest text-zinc-400">To Date</label>
          <input 
            type="date" 
            name="toDate"
            value={filters.toDate}
            onChange={handleFilterChange}
            className="w-full px-4 py-3 bg-zinc-50 border border-zinc-200 rounded focus:outline-none focus:ring-2 focus:ring-amber-500/20 font-bold text-sm"
          />
        </div>
      </div>

      <div className="bg-white rounded-md shadow-sm border border-zinc-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse border border-zinc-200">
            <thead className="bg-zinc-100">
              <tr>
                <th className="px-4 py-3 text-[11px] font-bold uppercase tracking-widest text-zinc-600 border border-zinc-200 w-12 text-center whitespace-nowrap">Sl No.</th>
                <th className="px-4 py-3 text-[11px] font-bold uppercase tracking-widest text-zinc-600 border border-zinc-200 whitespace-nowrap">Administrator</th>
                <th className="px-4 py-3 text-[11px] font-bold uppercase tracking-widest text-zinc-600 border border-zinc-200 whitespace-nowrap text-center">Action Type</th>
                <th className="px-4 py-3 text-[11px] font-bold uppercase tracking-widest text-zinc-600 border border-zinc-200 whitespace-nowrap">Description</th>
                <th className="px-4 py-3 text-[11px] font-bold uppercase tracking-widest text-zinc-600 border border-zinc-200 whitespace-nowrap">Date & Time</th>
                <th className="px-4 py-3 text-[11px] font-bold uppercase tracking-widest text-zinc-600 border border-zinc-200 whitespace-nowrap text-center w-24">Details</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-200">
              {logs.length > 0 ? logs.map((log, index) => (
                <tr key={log._id} className="hover:bg-zinc-50 transition-colors">
                  <td className="px-4 py-2 text-sm font-medium text-zinc-700 border border-zinc-200 text-center">{index + 1}</td>
                  <td className="px-4 py-2 border border-zinc-200 whitespace-nowrap">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded bg-zinc-100 flex items-center justify-center text-zinc-400 shrink-0 border border-zinc-200">
                        <CiUser size={18} />
                      </div>
                      <div>
                        <p className="text-sm font-bold text-zinc-900">{log.adminName || 'System Admin'}</p>
                        <p className="text-[10px] text-zinc-500 font-medium">{log.adminRole?.replace('_', ' ')}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-2 border border-zinc-200 text-center whitespace-nowrap">
                    <span className={`px-2 py-1 rounded text-[10px] font-bold uppercase tracking-widest ${getActivityColor(log.activityType)}`}>
                      {log.activityType}
                    </span>
                  </td>
                  <td className="px-4 py-2 text-sm font-medium text-zinc-700 border border-zinc-200 max-w-xs truncate">
                    {log.description || 'No description provided'}
                  </td>
                  <td className="px-4 py-2 border border-zinc-200 whitespace-nowrap">
                    <p className="text-sm font-bold text-zinc-700">{new Date(log.createdAt).toLocaleDateString()}</p>
                    <p className="text-[10px] text-zinc-500">{new Date(log.createdAt).toLocaleTimeString()}</p>
                  </td>
                  <td className="px-4 py-2 border border-zinc-200 text-center whitespace-nowrap">
                    <button className="p-1.5 bg-zinc-100 text-zinc-600 rounded hover:bg-amber-100 hover:text-amber-700 transition-colors">
                      <CiViewList size={18} />
                    </button>
                  </td>
                </tr>
              )) : (
                <tr>
                  <td colSpan="6" className="px-8 py-20 text-center border border-zinc-200">
                    <div className="w-16 h-16 bg-zinc-50 rounded flex items-center justify-center mx-auto mb-4 text-zinc-300 border border-zinc-200">
                      <CiBoxList size={32} />
                    </div>
                    <p className="text-zinc-500 font-bold">No activity logs found matching your filters.</p>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default ActivityLogs;
