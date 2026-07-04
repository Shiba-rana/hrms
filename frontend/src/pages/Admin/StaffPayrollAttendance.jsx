import { useState, useEffect } from 'react';
import { 
  CiCalendarDate,
  CiClock2,
  CiCirclePlus,
  CiTrash,
  CiBank
} from 'react-icons/ci';
import API from '../../utils/api';

const StaffPayrollAttendance = () => {
  const [activeTab, setActiveTab] = useState('attendance'); // 'attendance', 'leave', 'payroll'
  const [staffList, setStaffList] = useState([]);
  
  // Data States
  const [attendance, setAttendance] = useState([]);
  const [leaves, setLeaves] = useState([]);
  const [payrolls, setPayrolls] = useState([]);
  const [loading, setLoading] = useState(true);

  // Modal States
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  // Form States
  const [formData, setFormData] = useState({});

  useEffect(() => {
    fetchStaffList();
    fetchData();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeTab]);

  async function fetchStaffList() {
    try {
      const { data } = await API.get('/staff?limit=100');
      if (data.success) setStaffList(data.data.staff || []);
    } catch (err) {
      console.error("Failed to fetch staff:", err);
    }
  }

  async function fetchData() {
    setLoading(true);
    try {
      if (activeTab === 'attendance') {
        const { data } = await API.get('/staff/attendance');
        if (data.success) setAttendance(data.data || []);
      } else if (activeTab === 'leave') {
        const { data } = await API.get('/staff/leave');
        if (data.success) setLeaves(data.data || []);
      } else if (activeTab === 'payroll') {
        const { data } = await API.get('/staff/payroll');
        if (data.success) setPayrolls(data.data || []);
      }
    } catch (err) {
      console.error(`Failed to fetch ${activeTab}:`, err);
    } finally {
      setLoading(false);
    }
  }

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const openModal = () => {
    setError('');
    if (activeTab === 'attendance') {
      setFormData({ staff: '', date: new Date().toISOString().split('T')[0], checkInTime: '', checkOutTime: '', totalWorkingHours: 0, status: 'Present' });
    } else if (activeTab === 'leave') {
      setFormData({ staff: '', fromDate: '', toDate: '', reason: '', status: 'Pending' });
    } else if (activeTab === 'payroll') {
      setFormData({ staff: '', basicSalary: 0, bonus: 0, deduction: 0, netSalary: 0, paymentMonth: '', paymentDate: new Date().toISOString().split('T')[0], status: 'Pending' });
    }
    setIsModalOpen(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    
    // Auto-calculate Net Salary if Payroll
    const submitData = { ...formData };
    if (activeTab === 'payroll') {
      submitData.netSalary = Number(submitData.basicSalary) + Number(submitData.bonus) - Number(submitData.deduction);
    }

    try {
      const endpoint = `/staff/${activeTab}`;
      const { data } = await API.post(endpoint, submitData);
      if (data.success) {
        setSuccess(`${activeTab.charAt(0).toUpperCase() + activeTab.slice(1)} record created successfully!`);
        setIsModalOpen(false);
        fetchData();
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to save record');
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this record?")) return;
    try {
      const { data } = await API.delete(`/staff/${activeTab}/${id}`);
      if (data.success) {
        setSuccess('Record deleted');
        fetchData();
      }
    } catch (err) {
      alert(err.response?.data?.message || 'Delete failed');
    }
  };

  const selectedStaffObj = staffList.find(s => s._id === formData.staff);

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
          <h2 className="text-2xl sm:text-3xl font-black text-zinc-900">Attendance & <span className="text-amber-600">Payroll</span></h2>
          <p className="text-zinc-500 font-medium text-sm sm:text-base">Manage staff duty records, leaves, and monthly salaries.</p>
        </div>
        
        <button 
          onClick={openModal}
          className="flex items-center gap-2 bg-amber-600 hover:bg-amber-700 text-white px-5 py-3 rounded font-bold shadow-lg shadow-amber-900/10 active:scale-95 transition-all text-sm justify-center w-full md:w-auto"
        >
          <CiCirclePlus size={24} />
          Add {activeTab.charAt(0).toUpperCase() + activeTab.slice(1)}
        </button>
      </div>

      {/* Tabs */}
      <div className="flex gap-2 overflow-x-auto pb-2">
        <button 
          onClick={() => setActiveTab('attendance')} 
          className={`flex items-center gap-2 px-6 py-3 rounded font-bold text-sm whitespace-nowrap transition-all ${activeTab === 'attendance' ? 'bg-zinc-900 text-white' : 'bg-white text-zinc-500 border border-zinc-200 hover:bg-zinc-50'}`}
        >
          <CiClock2 size={20} /> Attendance
        </button>
        <button 
          onClick={() => setActiveTab('leave')} 
          className={`flex items-center gap-2 px-6 py-3 rounded font-bold text-sm whitespace-nowrap transition-all ${activeTab === 'leave' ? 'bg-zinc-900 text-white' : 'bg-white text-zinc-500 border border-zinc-200 hover:bg-zinc-50'}`}
        >
          <CiCalendarDate size={20} /> Leave Records
        </button>
        <button 
          onClick={() => setActiveTab('payroll')} 
          className={`flex items-center gap-2 px-6 py-3 rounded font-bold text-sm whitespace-nowrap transition-all ${activeTab === 'payroll' ? 'bg-zinc-900 text-white' : 'bg-white text-zinc-500 border border-zinc-200 hover:bg-zinc-50'}`}
        >
          <CiBank size={20} /> Payroll & Salary
        </button>
      </div>

      {/* Main Table Content */}
      <div className="bg-white rounded-md shadow-sm border border-zinc-100 overflow-hidden">
        <div className="overflow-x-auto">
          {loading ? (
            <div className="p-8 text-center text-zinc-500 font-bold">Loading records...</div>
          ) : (
            <table className="w-full text-left border-collapse border border-zinc-200">
              <thead className="bg-zinc-100">
                {activeTab === 'attendance' && (
                  <tr>
                    <th className="px-4 py-3 text-[11px] font-bold uppercase tracking-widest text-zinc-600 border border-zinc-200 w-12 text-center whitespace-nowrap">Sl No.</th>
                    <th className="px-4 py-3 text-[11px] font-bold uppercase tracking-widest text-zinc-600 border border-zinc-200 whitespace-nowrap">Staff Name</th>
                    <th className="px-4 py-3 text-[11px] font-bold uppercase tracking-widest text-zinc-600 border border-zinc-200 whitespace-nowrap">Date</th>
                    <th className="px-4 py-3 text-[11px] font-bold uppercase tracking-widest text-zinc-600 border border-zinc-200 whitespace-nowrap">Check In / Out</th>
                    <th className="px-4 py-3 text-[11px] font-bold uppercase tracking-widest text-zinc-600 border border-zinc-200 whitespace-nowrap text-center">Status</th>
                    <th className="px-4 py-3 text-[11px] font-bold uppercase tracking-widest text-zinc-600 border border-zinc-200 whitespace-nowrap text-center w-24">Actions</th>
                  </tr>
                )}
                {activeTab === 'leave' && (
                  <tr>
                    <th className="px-4 py-3 text-[11px] font-bold uppercase tracking-widest text-zinc-600 border border-zinc-200 w-12 text-center whitespace-nowrap">Sl No.</th>
                    <th className="px-4 py-3 text-[11px] font-bold uppercase tracking-widest text-zinc-600 border border-zinc-200 whitespace-nowrap">Staff Name</th>
                    <th className="px-4 py-3 text-[11px] font-bold uppercase tracking-widest text-zinc-600 border border-zinc-200 whitespace-nowrap">Leave Period</th>
                    <th className="px-4 py-3 text-[11px] font-bold uppercase tracking-widest text-zinc-600 border border-zinc-200 whitespace-nowrap">Reason</th>
                    <th className="px-4 py-3 text-[11px] font-bold uppercase tracking-widest text-zinc-600 border border-zinc-200 whitespace-nowrap text-center">Status</th>
                    <th className="px-4 py-3 text-[11px] font-bold uppercase tracking-widest text-zinc-600 border border-zinc-200 whitespace-nowrap text-center w-24">Actions</th>
                  </tr>
                )}
                {activeTab === 'payroll' && (
                  <tr>
                    <th className="px-4 py-3 text-[11px] font-bold uppercase tracking-widest text-zinc-600 border border-zinc-200 w-12 text-center whitespace-nowrap">Sl No.</th>
                    <th className="px-4 py-3 text-[11px] font-bold uppercase tracking-widest text-zinc-600 border border-zinc-200 whitespace-nowrap">Staff Name</th>
                    <th className="px-4 py-3 text-[11px] font-bold uppercase tracking-widest text-zinc-600 border border-zinc-200 whitespace-nowrap">Month</th>
                    <th className="px-4 py-3 text-[11px] font-bold uppercase tracking-widest text-zinc-600 border border-zinc-200 whitespace-nowrap text-right">Basic & Bonus</th>
                    <th className="px-4 py-3 text-[11px] font-bold uppercase tracking-widest text-zinc-600 border border-zinc-200 whitespace-nowrap text-right">Net Salary</th>
                    <th className="px-4 py-3 text-[11px] font-bold uppercase tracking-widest text-zinc-600 border border-zinc-200 whitespace-nowrap text-center">Status</th>
                    <th className="px-4 py-3 text-[11px] font-bold uppercase tracking-widest text-zinc-600 border border-zinc-200 whitespace-nowrap text-center w-24">Actions</th>
                  </tr>
                )}
              </thead>
              <tbody className="divide-y divide-zinc-200">
                {activeTab === 'attendance' && attendance.map((item, index) => (
                  <tr key={item._id} className="hover:bg-zinc-50 transition-colors">
                    <td className="px-4 py-2 text-sm font-medium text-zinc-700 border border-zinc-200 text-center">{index + 1}</td>
                    <td className="px-4 py-2 text-sm font-bold text-zinc-900 border border-zinc-200 whitespace-nowrap">{item.staff?.fullName || 'Unknown'}</td>
                    <td className="px-4 py-2 text-sm text-zinc-600 border border-zinc-200 whitespace-nowrap">{new Date(item.date).toLocaleDateString()}</td>
                    <td className="px-4 py-2 border border-zinc-200 whitespace-nowrap">
                      <p className="text-sm font-bold text-zinc-700">{item.checkInTime}</p>
                      <p className="text-[10px] text-zinc-500">{item.checkOutTime || 'Not checked out'}</p>
                    </td>
                    <td className="px-4 py-2 border border-zinc-200 text-center whitespace-nowrap">
                      <span className={`px-2 py-1 rounded text-[10px] font-bold uppercase tracking-widest ${item.status === 'Present' ? 'bg-emerald-100 text-emerald-700' : item.status === 'Absent' ? 'bg-rose-100 text-rose-700' : 'bg-amber-100 text-amber-700'}`}>
                        {item.status}
                      </span>
                    </td>
                    <td className="px-4 py-2 border border-zinc-200 text-center whitespace-nowrap">
                      <button onClick={() => handleDelete(item._id)} className="p-1.5 bg-zinc-100 text-zinc-600 rounded hover:bg-rose-100 hover:text-rose-700 transition-colors"><CiTrash size={18} /></button>
                    </td>
                  </tr>
                ))}

                {activeTab === 'leave' && leaves.map((item, index) => (
                  <tr key={item._id} className="hover:bg-zinc-50 transition-colors">
                    <td className="px-4 py-2 text-sm font-medium text-zinc-700 border border-zinc-200 text-center">{index + 1}</td>
                    <td className="px-4 py-2 text-sm font-bold text-zinc-900 border border-zinc-200 whitespace-nowrap">{item.staff?.fullName || 'Unknown'}</td>
                    <td className="px-4 py-2 border border-zinc-200 whitespace-nowrap">
                      <p className="text-sm font-bold text-zinc-700">{new Date(item.fromDate).toLocaleDateString()}</p>
                      <p className="text-[10px] text-zinc-500">To: {new Date(item.toDate).toLocaleDateString()}</p>
                    </td>
                    <td className="px-4 py-2 text-sm text-zinc-600 border border-zinc-200 max-w-[200px] truncate">{item.reason}</td>
                    <td className="px-4 py-2 border border-zinc-200 text-center whitespace-nowrap">
                      <span className={`px-2 py-1 rounded text-[10px] font-bold uppercase tracking-widest ${item.status === 'Approved' ? 'bg-emerald-100 text-emerald-700' : item.status === 'Rejected' ? 'bg-rose-100 text-rose-700' : 'bg-amber-100 text-amber-700'}`}>
                        {item.status}
                      </span>
                    </td>
                    <td className="px-4 py-2 border border-zinc-200 text-center whitespace-nowrap">
                      <button onClick={() => handleDelete(item._id)} className="p-1.5 bg-zinc-100 text-zinc-600 rounded hover:bg-rose-100 hover:text-rose-700 transition-colors"><CiTrash size={18} /></button>
                    </td>
                  </tr>
                ))}

                {activeTab === 'payroll' && payrolls.map((item, index) => (
                  <tr key={item._id} className="hover:bg-zinc-50 transition-colors">
                    <td className="px-4 py-2 text-sm font-medium text-zinc-700 border border-zinc-200 text-center">{index + 1}</td>
                    <td className="px-4 py-2 text-sm font-bold text-zinc-900 border border-zinc-200 whitespace-nowrap">{item.staff?.fullName || 'Unknown'}</td>
                    <td className="px-4 py-2 text-sm font-bold text-amber-600 border border-zinc-200 whitespace-nowrap">{item.paymentMonth}</td>
                    <td className="px-4 py-2 border border-zinc-200 text-right whitespace-nowrap">
                      <p className="text-sm font-bold text-zinc-700">₹{item.basicSalary}</p>
                      <p className="text-[10px] text-emerald-600">+ ₹{item.bonus}</p>
                    </td>
                    <td className="px-4 py-2 border border-zinc-200 text-right whitespace-nowrap">
                      <p className="text-[15px] font-black text-zinc-900">₹{item.netSalary}</p>
                      <p className="text-[10px] text-rose-500">- ₹{item.deduction} deduction</p>
                    </td>
                    <td className="px-4 py-2 border border-zinc-200 text-center whitespace-nowrap">
                      <span className={`px-2 py-1 rounded text-[10px] font-bold uppercase tracking-widest ${item.status === 'Paid' ? 'bg-emerald-100 text-emerald-700' : 'bg-rose-100 text-rose-700'}`}>
                        {item.status}
                      </span>
                    </td>
                    <td className="px-4 py-2 border border-zinc-200 text-center whitespace-nowrap">
                      <button onClick={() => handleDelete(item._id)} className="p-1.5 bg-zinc-100 text-zinc-600 rounded hover:bg-rose-100 hover:text-rose-700 transition-colors"><CiTrash size={18} /></button>
                    </td>
                  </tr>
                ))}

                {/* Empty states */}
                {((activeTab === 'attendance' && attendance.length === 0) || 
                  (activeTab === 'leave' && leaves.length === 0) || 
                  (activeTab === 'payroll' && payrolls.length === 0)) && (
                  <tr>
                    <td colSpan="7" className="p-8 text-center text-zinc-500 font-bold border border-zinc-200">
                      No {activeTab} records found.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          )}
        </div>
      </div>

      {/* Dynamic Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-start justify-center p-4 bg-zinc-900/60 backdrop-blur-sm overflow-y-auto pt-10 pb-10">
          <div className="bg-white rounded-[32px] sm:rounded-[40px] w-full max-w-2xl overflow-hidden shadow-2xl animate-scale-up my-8">
            <div className="p-6 sm:p-10">
              <div className="flex justify-between items-start mb-8">
                <div>
                  <h3 className="text-xl sm:text-2xl font-black text-zinc-900 capitalize">Add <span className="text-amber-600">{activeTab}</span></h3>
                  <p className="text-zinc-500 font-medium text-sm">Fill out the form below.</p>
                </div>
                <button onClick={() => setIsModalOpen(false)} className="text-zinc-400 hover:text-zinc-600 p-1">
                  <CiCirclePlus size={32} className="rotate-45" />
                </button>
              </div>

              {error && <div className="mb-6 p-4 bg-rose-50 text-rose-600 rounded text-sm font-bold border border-rose-100">{error}</div>}

              <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
                
                <div className="space-y-2 md:col-span-2">
                  <label className="text-xs font-black text-zinc-400 uppercase tracking-widest">Select Staff</label>
                  <select name="staff" required value={formData.staff} onChange={handleInputChange} className="w-full px-5 py-3.5 bg-zinc-50 border border-zinc-200 rounded focus:ring-2 focus:ring-amber-500/20 font-bold text-sm appearance-none">
                    <option value="">-- Choose Staff Member --</option>
                    {staffList.map(s => (
                      <option key={s._id} value={s._id}>{s.fullName} ({s.department})</option>
                    ))}
                  </select>
                </div>

                {/* Role / Dept autofill logic based on selected staff */}
                {selectedStaffObj && (
                  <>
                    <div className="space-y-2">
                      <label className="text-xs font-black text-zinc-400 uppercase tracking-widest">Role</label>
                      <input type="text" disabled value={selectedStaffObj.designation} className="w-full px-5 py-3.5 bg-zinc-100 border border-zinc-200 rounded font-bold text-sm text-zinc-500" />
                    </div>
                    <div className="space-y-2">
                      <label className="text-xs font-black text-zinc-400 uppercase tracking-widest">Department</label>
                      <input type="text" disabled value={selectedStaffObj.department} className="w-full px-5 py-3.5 bg-zinc-100 border border-zinc-200 rounded font-bold text-sm text-zinc-500" />
                    </div>
                  </>
                )}

                {/* Attendance Fields */}
                {activeTab === 'attendance' && (
                  <>
                    <div className="space-y-2 md:col-span-2">
                      <label className="text-xs font-black text-zinc-400 uppercase tracking-widest">Date</label>
                      <input type="date" name="date" required value={formData.date} onChange={handleInputChange} className="w-full px-5 py-3.5 bg-zinc-50 border border-zinc-200 rounded focus:ring-2 focus:ring-amber-500/20 font-bold text-sm" />
                    </div>
                    <div className="space-y-2">
                      <label className="text-xs font-black text-zinc-400 uppercase tracking-widest">Check-In Time</label>
                      <input type="time" name="checkInTime" required value={formData.checkInTime} onChange={handleInputChange} className="w-full px-5 py-3.5 bg-zinc-50 border border-zinc-200 rounded focus:ring-2 focus:ring-amber-500/20 font-bold text-sm" />
                    </div>
                    <div className="space-y-2">
                      <label className="text-xs font-black text-zinc-400 uppercase tracking-widest">Check-Out Time</label>
                      <input type="time" name="checkOutTime" value={formData.checkOutTime} onChange={handleInputChange} className="w-full px-5 py-3.5 bg-zinc-50 border border-zinc-200 rounded focus:ring-2 focus:ring-amber-500/20 font-bold text-sm" />
                    </div>
                    <div className="space-y-2">
                      <label className="text-xs font-black text-zinc-400 uppercase tracking-widest">Total Hours</label>
                      <input type="number" step="0.5" name="totalWorkingHours" required value={formData.totalWorkingHours} onChange={handleInputChange} className="w-full px-5 py-3.5 bg-zinc-50 border border-zinc-200 rounded focus:ring-2 focus:ring-amber-500/20 font-bold text-sm" />
                    </div>
                    <div className="space-y-2">
                      <label className="text-xs font-black text-zinc-400 uppercase tracking-widest">Status</label>
                      <select name="status" value={formData.status} onChange={handleInputChange} className="w-full px-5 py-3.5 bg-zinc-50 border border-zinc-200 rounded focus:ring-2 focus:ring-amber-500/20 font-bold text-sm appearance-none">
                        <option value="Present">Present</option>
                        <option value="Absent">Absent</option>
                        <option value="Half Day">Half Day</option>
                      </select>
                    </div>
                  </>
                )}

                {/* Leave Fields */}
                {activeTab === 'leave' && (
                  <>
                    <div className="space-y-2">
                      <label className="text-xs font-black text-zinc-400 uppercase tracking-widest">From Date</label>
                      <input type="date" name="fromDate" required value={formData.fromDate} onChange={handleInputChange} className="w-full px-5 py-3.5 bg-zinc-50 border border-zinc-200 rounded focus:ring-2 focus:ring-amber-500/20 font-bold text-sm" />
                    </div>
                    <div className="space-y-2">
                      <label className="text-xs font-black text-zinc-400 uppercase tracking-widest">To Date</label>
                      <input type="date" name="toDate" required value={formData.toDate} onChange={handleInputChange} className="w-full px-5 py-3.5 bg-zinc-50 border border-zinc-200 rounded focus:ring-2 focus:ring-amber-500/20 font-bold text-sm" />
                    </div>
                    <div className="space-y-2 md:col-span-2">
                      <label className="text-xs font-black text-zinc-400 uppercase tracking-widest">Reason</label>
                      <textarea name="reason" required value={formData.reason} onChange={handleInputChange} className="w-full px-5 py-3.5 bg-zinc-50 border border-zinc-200 rounded focus:ring-2 focus:ring-amber-500/20 font-bold text-sm resize-none"></textarea>
                    </div>
                    <div className="space-y-2 md:col-span-2">
                      <label className="text-xs font-black text-zinc-400 uppercase tracking-widest">Status</label>
                      <select name="status" value={formData.status} onChange={handleInputChange} className="w-full px-5 py-3.5 bg-zinc-50 border border-zinc-200 rounded focus:ring-2 focus:ring-amber-500/20 font-bold text-sm appearance-none">
                        <option value="Pending">Pending</option>
                        <option value="Approved">Approved</option>
                        <option value="Rejected">Rejected</option>
                      </select>
                    </div>
                  </>
                )}

                {/* Payroll Fields */}
                {activeTab === 'payroll' && (
                  <>
                    <div className="space-y-2">
                      <label className="text-xs font-black text-zinc-400 uppercase tracking-widest">Basic Salary (₹)</label>
                      <input type="number" name="basicSalary" required value={formData.basicSalary} onChange={handleInputChange} className="w-full px-5 py-3.5 bg-zinc-50 border border-zinc-200 rounded focus:ring-2 focus:ring-amber-500/20 font-bold text-sm" />
                    </div>
                    <div className="space-y-2">
                      <label className="text-xs font-black text-zinc-400 uppercase tracking-widest">Bonus (₹)</label>
                      <input type="number" name="bonus" value={formData.bonus} onChange={handleInputChange} className="w-full px-5 py-3.5 bg-zinc-50 border border-zinc-200 rounded focus:ring-2 focus:ring-amber-500/20 font-bold text-sm" />
                    </div>
                    <div className="space-y-2">
                      <label className="text-xs font-black text-zinc-400 uppercase tracking-widest">Deduction (₹)</label>
                      <input type="number" name="deduction" value={formData.deduction} onChange={handleInputChange} className="w-full px-5 py-3.5 bg-zinc-50 border border-zinc-200 rounded focus:ring-2 focus:ring-amber-500/20 font-bold text-sm" />
                    </div>
                    <div className="space-y-2">
                      <label className="text-xs font-black text-zinc-400 uppercase tracking-widest">Payment Month</label>
                      <input type="text" name="paymentMonth" placeholder="e.g. August 2026" required value={formData.paymentMonth} onChange={handleInputChange} className="w-full px-5 py-3.5 bg-zinc-50 border border-zinc-200 rounded focus:ring-2 focus:ring-amber-500/20 font-bold text-sm" />
                    </div>
                    <div className="space-y-2">
                      <label className="text-xs font-black text-zinc-400 uppercase tracking-widest">Payment Date</label>
                      <input type="date" name="paymentDate" required value={formData.paymentDate} onChange={handleInputChange} className="w-full px-5 py-3.5 bg-zinc-50 border border-zinc-200 rounded focus:ring-2 focus:ring-amber-500/20 font-bold text-sm" />
                    </div>
                    <div className="space-y-2">
                      <label className="text-xs font-black text-zinc-400 uppercase tracking-widest">Status</label>
                      <select name="status" value={formData.status} onChange={handleInputChange} className="w-full px-5 py-3.5 bg-zinc-50 border border-zinc-200 rounded focus:ring-2 focus:ring-amber-500/20 font-bold text-sm appearance-none">
                        <option value="Pending">Pending</option>
                        <option value="Paid">Paid</option>
                      </select>
                    </div>
                  </>
                )}

                <div className="md:col-span-2 pt-6">
                  <button type="submit" className="w-full bg-zinc-900 hover:bg-black text-white py-5 rounded font-black uppercase tracking-widest shadow-xl shadow-zinc-200 active:scale-[0.98] transition-all">
                    Submit Record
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

export default StaffPayrollAttendance;
