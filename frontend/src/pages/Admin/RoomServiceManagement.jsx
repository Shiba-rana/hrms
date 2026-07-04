import { useState, useEffect } from 'react';
import { 
  CiCirclePlus, 
  CiTrash 
} from 'react-icons/ci';
import API from '../../utils/api';

const RoomServiceManagement = () => {
  const [requests, setRequests] = useState([]);
  const [staffList, setStaffList] = useState([]);
  const [rooms, setRooms] = useState([]);
  const [loading, setLoading] = useState(true);
  
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [formData, setFormData] = useState({
    roomNumber: '',
    requestDetails: '',
    assignedStaff: '',
    status: 'Pending'
  });
  
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  useEffect(() => {
    fetchRequests();
    fetchStaffAndRooms();
  }, []);

  async function fetchRequests() {
    setLoading(true);
    try {
      const { data } = await API.get('/hotel/room-services');
      if (data.success) setRequests(data.data || []);
    } catch (err) {
      console.error("Error fetching room service requests:", err);
    } finally {
      setLoading(false);
    }
  }

  async function fetchStaffAndRooms() {
    try {
      const [staffRes, roomRes] = await Promise.all([
        API.get('/staff?workLocation=hotel&limit=100'),
        API.get('/hotel/rooms?limit=100')
      ]);
      if (staffRes.data.success) setStaffList(staffRes.data.data.staff || []);
      if (roomRes.data.success) setRooms(roomRes.data.data.rooms || []);
    } catch (err) {
      console.error("Error fetching staff/rooms:", err);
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
      const { data } = await API.post('/hotel/room-services', formData);
      if (data.success) {
        setSuccess('Room service request created');
        setIsModalOpen(false);
        setFormData({ roomNumber: '', requestDetails: '', assignedStaff: '', status: 'Pending' });
        fetchRequests();
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to submit request');
    }
  };

  const handleStatusUpdate = async (id, status) => {
    try {
      const { data } = await API.put(`/hotel/room-services/${id}`, { status });
      if (data.success) {
        setSuccess(`Request status updated to ${status}`);
        fetchRequests();
      }
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to update status');
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this request?")) return;
    try {
      const { data } = await API.delete(`/hotel/room-services/${id}`);
      if (data.success) {
        setSuccess('Request deleted');
        fetchRequests();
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
          <h2 className="text-2xl sm:text-3xl font-black text-zinc-900">Room Service <span className="text-amber-600">Requests</span></h2>
          <p className="text-zinc-500 font-medium text-sm sm:text-base">Track customer service orders and assign hotel staff.</p>
        </div>
        <button onClick={() => setIsModalOpen(true)} className="flex items-center gap-2 bg-amber-600 hover:bg-amber-700 text-white px-5 py-3 rounded font-bold shadow-lg text-sm justify-center">
          <CiCirclePlus size={24} /> Create Request
        </button>
      </div>

      <div className="bg-white rounded-md shadow-sm border border-zinc-100 overflow-hidden">
        <div className="overflow-x-auto">
          {loading ? (
            <div className="p-8 text-center text-zinc-500 font-bold">Loading requests...</div>
          ) : (
            <table className="w-full text-left border-collapse border border-zinc-200">
              <thead className="bg-zinc-100">
                <tr>
                  <th className="px-4 py-3 text-[11px] font-bold uppercase tracking-widest text-zinc-600 border border-zinc-200 w-12 text-center whitespace-nowrap">Sl No.</th>
                  <th className="px-4 py-3 text-[11px] font-bold uppercase tracking-widest text-zinc-600 border border-zinc-200 whitespace-nowrap text-center">Room No</th>
                  <th className="px-4 py-3 text-[11px] font-bold uppercase tracking-widest text-zinc-600 border border-zinc-200 whitespace-nowrap">Request Details</th>
                  <th className="px-4 py-3 text-[11px] font-bold uppercase tracking-widest text-zinc-600 border border-zinc-200 whitespace-nowrap">Date & Time</th>
                  <th className="px-4 py-3 text-[11px] font-bold uppercase tracking-widest text-zinc-600 border border-zinc-200 whitespace-nowrap">Assigned Staff</th>
                  <th className="px-4 py-3 text-[11px] font-bold uppercase tracking-widest text-zinc-600 border border-zinc-200 whitespace-nowrap text-center">Status</th>
                  <th className="px-4 py-3 text-[11px] font-bold uppercase tracking-widest text-zinc-600 border border-zinc-200 whitespace-nowrap text-center w-24">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-200">
                {requests.map((req, index) => (
                  <tr key={req._id} className="hover:bg-zinc-50 transition-colors">
                    <td className="px-4 py-2 text-sm font-medium text-zinc-700 border border-zinc-200 text-center">{index + 1}</td>
                    <td className="px-4 py-2 text-sm font-black text-zinc-900 border border-zinc-200 text-center whitespace-nowrap">{req.roomNumber}</td>
                    <td className="px-4 py-2 text-sm font-bold text-zinc-800 border border-zinc-200 max-w-md">{req.requestDetails}</td>
                    <td className="px-4 py-2 text-sm text-zinc-600 border border-zinc-200 whitespace-nowrap">{new Date(req.createdAt).toLocaleString()}</td>
                    <td className="px-4 py-2 text-sm font-bold text-zinc-700 border border-zinc-200 whitespace-nowrap">{req.assignedStaff || 'Unassigned'}</td>
                    <td className="px-4 py-2 border border-zinc-200 text-center whitespace-nowrap">
                      <select 
                        value={req.status} 
                        onChange={(e) => handleStatusUpdate(req._id, e.target.value)}
                        className={`text-[10px] font-black uppercase tracking-widest px-2 py-1 rounded border cursor-pointer ${
                          req.status === 'Completed' ? 'bg-emerald-50 text-emerald-700 border-emerald-200' : req.status === 'Processing' ? 'bg-blue-50 text-blue-700 border-blue-200' : 'bg-amber-50 text-amber-700 border-amber-200'
                        }`}
                      >
                        <option value="Pending">Pending</option>
                        <option value="Processing">Processing</option>
                        <option value="Completed">Completed</option>
                      </select>
                    </td>
                    <td className="px-4 py-2 border border-zinc-200 text-center whitespace-nowrap">
                      <button onClick={() => handleDelete(req._id)} className="p-1.5 bg-zinc-100 text-zinc-600 rounded hover:bg-rose-100 hover:text-rose-700 transition-colors"><CiTrash size={18} /></button>
                    </td>
                  </tr>
                ))}
                {requests.length === 0 && <tr><td colSpan="7" className="p-8 text-center text-zinc-500 font-bold border border-zinc-200">No active room service requests.</td></tr>}
              </tbody>
            </table>
          )}
        </div>
      </div>

      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-start justify-center p-4 bg-zinc-900/60 backdrop-blur-sm overflow-y-auto pt-10 pb-10">
          <div className="bg-white rounded-[32px] sm:rounded-[40px] w-full max-w-lg p-6 sm:p-10 shadow-2xl animate-scale-up">
            <div className="flex justify-between items-start mb-8">
              <h3 className="text-xl sm:text-2xl font-black text-zinc-900">New Service <span className="text-amber-600">Order</span></h3>
              <button onClick={() => setIsModalOpen(false)} className="text-zinc-400 hover:text-zinc-600"><CiCirclePlus size={32} className="rotate-45" /></button>
            </div>
            {error && <div className="mb-6 p-4 bg-rose-50 text-rose-600 rounded text-sm font-bold border border-rose-100">{error}</div>}
            
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-2">
                <label className="text-xs font-black text-zinc-400 uppercase tracking-widest">Select Room</label>
                <select name="roomNumber" required value={formData.roomNumber} onChange={handleInputChange} className="w-full px-5 py-3.5 bg-zinc-50 border border-zinc-200 rounded font-bold text-sm appearance-none cursor-pointer">
                  <option value="">-- Select Room Number --</option>
                  {rooms.map(r => (<option key={r._id} value={r.roomNumber}>Room {r.roomNumber} ({r.category?.name})</option>))}
                </select>
              </div>
              <div className="space-y-2">
                <label className="text-xs font-black text-zinc-400 uppercase tracking-widest">Request Details</label>
                <textarea name="requestDetails" rows="3" placeholder="e.g. Extra towels, dinner tray cleanup, AC repair" required value={formData.requestDetails} onChange={handleInputChange} className="w-full px-5 py-3.5 bg-zinc-50 border border-zinc-200 rounded font-bold text-sm resize-none"></textarea>
              </div>
              <div className="space-y-2">
                <label className="text-xs font-black text-zinc-400 uppercase tracking-widest">Assign Staff Member</label>
                <select name="assignedStaff" value={formData.assignedStaff} onChange={handleInputChange} className="w-full px-5 py-3.5 bg-zinc-50 border border-zinc-200 rounded font-bold text-sm appearance-none cursor-pointer">
                  <option value="">-- Unassigned (General Pool) --</option>
                  {staffList.map(s => (<option key={s._id} value={s.fullName}>{s.fullName} ({s.department})</option>))}
                </select>
              </div>
              <div className="space-y-2">
                <label className="text-xs font-black text-zinc-400 uppercase tracking-widest">Status</label>
                <select name="status" value={formData.status} onChange={handleInputChange} className="w-full px-5 py-3.5 bg-zinc-50 border border-zinc-200 rounded font-bold text-sm appearance-none cursor-pointer">
                  <option value="Pending">Pending</option>
                  <option value="Processing">Processing</option>
                  <option value="Completed">Completed</option>
                </select>
              </div>
              <div className="pt-4">
                <button type="submit" className="w-full bg-zinc-900 hover:bg-black text-white py-4 rounded font-black uppercase tracking-widest">Submit Request</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default RoomServiceManagement;
