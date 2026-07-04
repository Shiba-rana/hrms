import { useState, useEffect } from 'react';
import { 
  CiCirclePlus, 
  CiTrash, 
  CiSearch
} from 'react-icons/ci';
import API from '../../utils/api';
import { useAuth } from '../../context/AuthContext';

const StaffManagement = () => {
  const { user } = useAuth();
  const [staff, setStaff] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [filterLocation, setFilterLocation] = useState(user?.role === 'restaurant_admin' ? 'restaurant' : user?.role === 'hotel_admin' ? 'hotel' : 'All');
  
  const [formData, setFormData] = useState({
    fullName: '',
    mobileNumber: '',
    email: '',
    address: '',
    workLocation: user?.role === 'restaurant_admin' ? 'restaurant' : 'hotel',
    department: '',
    designation: '',
    joiningDate: new Date().toISOString().split('T')[0],
    salary: '',
    shiftTime: '',
    status: 'Active'
  });
  const [files, setFiles] = useState({
    profileImage: null,
    idProof: null
  });
  
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  useEffect(() => {
    fetchStaff();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [filterLocation]);

  async function fetchStaff() {
    setLoading(true);
    try {
      let endpoint = '/staff?limit=100';
      if (filterLocation !== 'All') {
        endpoint += `&workLocation=${filterLocation}`;
      }
      const { data } = await API.get(endpoint);
      if (data.success) {
        setStaff(data.data.staff || []);
      }
    } catch (err) {
      console.error("Error fetching staff:", err);
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleFileChange = (e) => {
    const { name, files: fileList } = e.target;
    setFiles(prev => ({ ...prev, [name]: fileList[0] }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    
    const form = new FormData();
    Object.keys(formData).forEach(key => {
      form.append(key, formData[key]);
    });
    if (files.profileImage) form.append('profileImage', files.profileImage);
    if (files.idProof) form.append('idProof', files.idProof);

    try {
      const { data } = await API.post('/staff', form, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });
      if (data.success) {
        setSuccess('Staff record created successfully!');
        setIsModalOpen(false);
        setFormData({
          fullName: '',
          mobileNumber: '',
          email: '',
          address: '',
          workLocation: user?.role === 'restaurant_admin' ? 'restaurant' : 'hotel',
          department: '',
          designation: '',
          joiningDate: new Date().toISOString().split('T')[0],
          salary: '',
          shiftTime: '',
          status: 'Active'
        });
        setFiles({ profileImage: null, idProof: null });
        fetchStaff();
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to create staff record');
    }
  };

  const handleDeleteStaff = async (id) => {
    if (!window.confirm("Are you sure you want to delete this staff member? This action cannot be undone.")) return;
    try {
      const { data } = await API.delete(`/staff/${id}`);
      if (data.success) {
        setSuccess('Staff deleted successfully');
        fetchStaff();
      }
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to delete staff');
    }
  };

  const serverUrl = import.meta.env.VITE_API_URL ? import.meta.env.VITE_API_URL.replace('/api', '') : 'http://localhost:3005';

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
          <h2 className="text-2xl sm:text-3xl font-black text-zinc-900">Staff <span className="text-amber-600">Management</span></h2>
          <p className="text-zinc-500 font-medium text-sm sm:text-base">Manage hotel and restaurant employee records.</p>
        </div>
        
        <div className="flex flex-col sm:flex-row gap-4 w-full md:w-auto">
          {user?.role === 'super_admin' && (
            <select 
              value={filterLocation}
              onChange={(e) => setFilterLocation(e.target.value)}
              className="px-4 py-3 bg-white border border-zinc-200 rounded font-bold text-sm focus:outline-none focus:ring-2 focus:ring-amber-500/20"
            >
              <option value="All">All Locations</option>
              <option value="hotel">Hotel Only</option>
              <option value="restaurant">Restaurant Only</option>
            </select>
          )}
          <button 
            onClick={() => setIsModalOpen(true)}
            className="flex items-center gap-2 bg-amber-600 hover:bg-amber-700 text-white px-5 py-3 rounded font-bold shadow-lg shadow-amber-900/10 active:scale-95 transition-all text-sm justify-center"
          >
            <CiCirclePlus size={24} />
            Add New Staff
          </button>
        </div>
      </div>

      {/* Staff List Table */}
      <div className="bg-white rounded-md shadow-sm border border-zinc-100 overflow-hidden">
        <div className="p-6 sm:p-8 border-b border-zinc-50 flex items-center justify-between">
          <div className="relative w-full max-w-md">
            <CiSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-400" size={20} />
            <input 
              type="text" 
              placeholder="Search staff..." 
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
                  <th className="px-4 py-3 text-[11px] font-bold uppercase tracking-widest text-zinc-600 border border-zinc-200 text-center whitespace-nowrap">Image</th>
                  <th className="px-4 py-3 text-[11px] font-bold uppercase tracking-widest text-zinc-600 border border-zinc-200 whitespace-nowrap">Name</th>
                  <th className="px-4 py-3 text-[11px] font-bold uppercase tracking-widest text-zinc-600 border border-zinc-200 whitespace-nowrap">Designation</th>
                  <th className="px-4 py-3 text-[11px] font-bold uppercase tracking-widest text-zinc-600 border border-zinc-200 whitespace-nowrap">Department</th>
                  <th className="px-4 py-3 text-[11px] font-bold uppercase tracking-widest text-zinc-600 border border-zinc-200 whitespace-nowrap">Contact</th>
                  <th className="px-4 py-3 text-[11px] font-bold uppercase tracking-widest text-zinc-600 border border-zinc-200 text-center whitespace-nowrap">Location</th>
                  <th className="px-4 py-3 text-[11px] font-bold uppercase tracking-widest text-zinc-600 border border-zinc-200 whitespace-nowrap">Salary (₹)</th>
                  <th className="px-4 py-3 text-[11px] font-bold uppercase tracking-widest text-zinc-600 border border-zinc-200 whitespace-nowrap">Shift</th>
                  <th className="px-4 py-3 text-[11px] font-bold uppercase tracking-widest text-zinc-600 border border-zinc-200 text-center w-24 whitespace-nowrap">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-200">
                {staff.map((emp, index) => (
                  <tr key={emp._id} className="hover:bg-zinc-50 transition-colors">
                    <td className="px-4 py-2 text-sm font-medium text-zinc-700 border border-zinc-200 text-center">{index + 1}</td>
                    <td className="px-4 py-2 border border-zinc-200 text-center">
                      <div className="w-10 h-10 mx-auto rounded overflow-hidden bg-zinc-100 border border-zinc-200">
                        {emp.profileImage ? (
                          <img src={`${serverUrl}/${emp.profileImage.replace(/\\/g, '/').replace(/^src\//, '')}`} alt={emp.fullName} className="w-full h-full object-cover" />
                        ) : (
                          <div className="w-full h-full flex items-center justify-center text-zinc-400 font-black text-lg">
                            {emp.fullName.charAt(0)}
                          </div>
                        )}
                      </div>
                    </td>
                    <td className="px-4 py-2 border border-zinc-200 whitespace-nowrap">
                      <p className="text-sm font-bold text-zinc-900">{emp.fullName}</p>
                      <p className="text-[10px] text-zinc-500 font-medium">Joined: {new Date(emp.joiningDate).toLocaleDateString()}</p>
                    </td>
                    <td className="px-4 py-2 text-sm font-bold text-zinc-700 border border-zinc-200 whitespace-nowrap">{emp.designation}</td>
                    <td className="px-4 py-2 text-sm text-zinc-600 border border-zinc-200 whitespace-nowrap">{emp.department}</td>
                    <td className="px-4 py-2 text-sm text-zinc-600 border border-zinc-200 whitespace-nowrap">{emp.mobileNumber}</td>
                    <td className="px-4 py-2 border border-zinc-200 text-center whitespace-nowrap">
                      <span className={`px-2 py-1 rounded text-[10px] font-bold uppercase tracking-widest ${
                        emp.workLocation === 'hotel' ? 'bg-blue-100 text-blue-700' : 
                        emp.workLocation === 'restaurant' ? 'bg-amber-100 text-amber-700' : 'bg-purple-100 text-purple-700'
                      }`}>
                        {emp.workLocation}
                      </span>
                    </td>
                    <td className="px-4 py-2 text-sm font-bold text-zinc-900 border border-zinc-200 whitespace-nowrap">₹{emp.salary?.toLocaleString('en-IN')}</td>
                    <td className="px-4 py-2 text-sm text-zinc-600 border border-zinc-200 whitespace-nowrap">{emp.shiftTime}</td>
                    <td className="px-4 py-2 border border-zinc-200 text-center whitespace-nowrap">
                      <button 
                        onClick={() => handleDeleteStaff(emp._id)}
                        className="p-1.5 bg-zinc-100 text-zinc-600 rounded hover:bg-rose-100 hover:text-rose-700 transition-colors"
                      >
                        <CiTrash size={18} />
                      </button>
                    </td>
                  </tr>
                ))}
                {staff.length === 0 && (
                  <tr>
                    <td colSpan="10" className="p-8 text-center text-zinc-500 font-bold border border-zinc-200">
                      No staff records found.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          )}
        </div>
      </div>

      {/* Create Staff Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-start justify-center p-4 bg-zinc-900/60 backdrop-blur-sm overflow-y-auto pt-10 pb-10">
          <div className="bg-white rounded-[32px] sm:rounded-[40px] w-full max-w-3xl overflow-hidden shadow-2xl animate-scale-up my-8">
            <div className="p-6 sm:p-10">
              <div className="flex justify-between items-start mb-8">
                <div>
                  <h3 className="text-xl sm:text-2xl font-black text-zinc-900">Add New <span className="text-amber-600">Staff</span></h3>
                  <p className="text-zinc-500 font-medium text-sm">Enter the employee details below.</p>
                </div>
                <button onClick={() => setIsModalOpen(false)} className="text-zinc-400 hover:text-zinc-600 p-1">
                  <CiCirclePlus size={32} className="rotate-45" />
                </button>
              </div>

              {error && <div className="mb-6 p-4 bg-rose-50 text-rose-600 rounded text-sm font-bold border border-rose-100">{error}</div>}

              <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
                
                {/* Personal Info */}
                <div className="space-y-2">
                  <label className="text-xs font-black text-zinc-400 uppercase tracking-widest">Full Name</label>
                  <input type="text" name="fullName" required value={formData.fullName} onChange={handleInputChange} className="w-full px-5 py-3.5 bg-zinc-50 border border-zinc-200 rounded focus:ring-2 focus:ring-amber-500/20 font-bold text-sm" />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-black text-zinc-400 uppercase tracking-widest">Mobile Number</label>
                  <input 
                    type="tel" name="mobileNumber" required value={formData.mobileNumber} onChange={handleInputChange} 
                    minLength={10}
                    maxLength={10}
                    pattern="[0-9]{10}"
                    title="Please enter a valid 10-digit mobile number"
                    onInput={(e) => (e.target.value = e.target.value.replace(/[^0-9]/g, ''))}
                    className="w-full px-5 py-3.5 bg-zinc-50 border border-zinc-200 rounded focus:ring-2 focus:ring-amber-500/20 font-bold text-sm" 
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-black text-zinc-400 uppercase tracking-widest">Email Address</label>
                  <input type="email" name="email" required value={formData.email} onChange={handleInputChange} className="w-full px-5 py-3.5 bg-zinc-50 border border-zinc-200 rounded focus:ring-2 focus:ring-amber-500/20 font-bold text-sm" />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-black text-zinc-400 uppercase tracking-widest">Address</label>
                  <input type="text" name="address" required value={formData.address} onChange={handleInputChange} className="w-full px-5 py-3.5 bg-zinc-50 border border-zinc-200 rounded focus:ring-2 focus:ring-amber-500/20 font-bold text-sm" />
                </div>

                {/* Work Details */}
                <div className="space-y-2">
                  <label className="text-xs font-black text-zinc-400 uppercase tracking-widest">Work Location</label>
                  <select name="workLocation" value={formData.workLocation} onChange={handleInputChange} className="w-full px-5 py-3.5 bg-zinc-50 border border-zinc-200 rounded focus:ring-2 focus:ring-amber-500/20 font-bold text-sm appearance-none">
                    <option value="hotel">Hotel</option>
                    <option value="restaurant">Restaurant</option>
                    <option value="both">Both</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-black text-zinc-400 uppercase tracking-widest">Department</label>
                  <input type="text" name="department" placeholder="e.g. Reception, Kitchen, Housekeeping" required value={formData.department} onChange={handleInputChange} className="w-full px-5 py-3.5 bg-zinc-50 border border-zinc-200 rounded focus:ring-2 focus:ring-amber-500/20 font-bold text-sm" />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-black text-zinc-400 uppercase tracking-widest">Designation</label>
                  <input type="text" name="designation" placeholder="e.g. Manager, Chef, Waiter" required value={formData.designation} onChange={handleInputChange} className="w-full px-5 py-3.5 bg-zinc-50 border border-zinc-200 rounded focus:ring-2 focus:ring-amber-500/20 font-bold text-sm" />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-black text-zinc-400 uppercase tracking-widest">Joining Date</label>
                  <input type="date" name="joiningDate" required value={formData.joiningDate} onChange={handleInputChange} className="w-full px-5 py-3.5 bg-zinc-50 border border-zinc-200 rounded focus:ring-2 focus:ring-amber-500/20 font-bold text-sm" />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-black text-zinc-400 uppercase tracking-widest">Salary (₹)</label>
                  <input type="number" name="salary" required value={formData.salary} onChange={handleInputChange} className="w-full px-5 py-3.5 bg-zinc-50 border border-zinc-200 rounded focus:ring-2 focus:ring-amber-500/20 font-bold text-sm" />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-black text-zinc-400 uppercase tracking-widest">Shift Time</label>
                  <input type="text" name="shiftTime" placeholder="e.g. 09:00 AM - 06:00 PM" required value={formData.shiftTime} onChange={handleInputChange} className="w-full px-5 py-3.5 bg-zinc-50 border border-zinc-200 rounded focus:ring-2 focus:ring-amber-500/20 font-bold text-sm" />
                </div>

                {/* Uploads */}
                <div className="space-y-2">
                  <label className="text-xs font-black text-zinc-400 uppercase tracking-widest">Profile Image</label>
                  <input type="file" name="profileImage" accept="image/*" onChange={handleFileChange} className="w-full px-5 py-3 bg-zinc-50 border border-zinc-200 rounded text-sm" />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-black text-zinc-400 uppercase tracking-widest">ID Proof Document</label>
                  <input type="file" name="idProof" accept="image/*,.pdf" onChange={handleFileChange} className="w-full px-5 py-3 bg-zinc-50 border border-zinc-200 rounded text-sm" />
                </div>

                <div className="md:col-span-2 pt-6">
                  <button type="submit" className="w-full bg-zinc-900 hover:bg-black text-white py-5 rounded font-black uppercase tracking-widest shadow-xl shadow-zinc-200 active:scale-[0.98] transition-all">
                    Add Staff Member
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

export default StaffManagement;
