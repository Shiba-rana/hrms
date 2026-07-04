import { useState, useEffect } from 'react';
import { 
  CiSearch, 
  CiEdit, 
  CiCirclePlus
} from 'react-icons/ci';
import API from '../../utils/api';

const RoomBookingManagement = () => {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedBooking, setSelectedBooking] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [success, setSuccess] = useState('');

  useEffect(() => {
    fetchBookings();
  }, []);

  async function fetchBookings() {
    setLoading(true);
    try {
      const { data } = await API.get('/hotel/room-bookings');
      if (data.success) setBookings(data.data.bookings || []);
    } catch (err) {
      console.error("Error fetching room bookings:", err);
    } finally {
      setLoading(false);
    }
  }

  const handleStatusChange = async (id, status) => {
    try {
      const { data } = await API.put(`/hotel/room-bookings/${id}/status`, { bookingStatus: status, status });
      if (data.success) {
        setSuccess(`Booking status updated to ${status}`);
        fetchBookings();
        if (selectedBooking?._id === id) setSelectedBooking(prev => ({ ...prev, bookingStatus: status }));
      }
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to update status');
    }
  };

  const handlePaymentChange = async (id, status) => {
    try {
      const { data } = await API.put(`/hotel/room-bookings/${id}/payment`, { paymentStatus: status, status });
      if (data.success) {
        setSuccess(`Payment status updated to ${status}`);
        fetchBookings();
        if (selectedBooking?._id === id) setSelectedBooking(prev => ({ ...prev, paymentStatus: status }));
      }
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to update payment status');
    }
  };

  const openDetailsModal = (b) => {
    setSelectedBooking(b);
    setIsModalOpen(true);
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
          <h2 className="text-2xl sm:text-3xl font-black text-zinc-900">Room Booking <span className="text-amber-600">Management</span></h2>
          <p className="text-zinc-500 font-medium text-sm sm:text-base">Review customer reservations and update booking statuses.</p>
        </div>
      </div>

      {/* Bookings Table */}
      <div className="bg-white rounded-md shadow-sm border border-zinc-100 overflow-hidden">
        <div className="p-6 sm:p-8 border-b border-zinc-50 flex items-center justify-between">
          <div className="relative w-full max-w-md">
            <CiSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-400" size={20} />
            <input type="text" placeholder="Search bookings..." className="w-full pl-12 pr-4 py-3 bg-zinc-50 border border-zinc-200 rounded focus:outline-none focus:ring-2 focus:ring-amber-500/20 text-sm font-bold" />
          </div>
        </div>

        <div className="overflow-x-auto">
          {loading ? (
            <div className="p-8 text-center text-zinc-500 font-bold">Loading customer reservations...</div>
          ) : (
            <table className="w-full text-left border-collapse border border-zinc-200">
              <thead className="bg-zinc-100">
                <tr>
                  <th className="px-4 py-3 text-[11px] font-bold uppercase tracking-widest text-zinc-600 border border-zinc-200 w-12 text-center whitespace-nowrap">Sl No.</th>
                  <th className="px-4 py-3 text-[11px] font-bold uppercase tracking-widest text-zinc-600 border border-zinc-200 whitespace-nowrap">Booking ID</th>
                  <th className="px-4 py-3 text-[11px] font-bold uppercase tracking-widest text-zinc-600 border border-zinc-200 whitespace-nowrap">Guest Details</th>
                  <th className="px-4 py-3 text-[11px] font-bold uppercase tracking-widest text-zinc-600 border border-zinc-200 whitespace-nowrap">Room</th>
                  <th className="px-4 py-3 text-[11px] font-bold uppercase tracking-widest text-zinc-600 border border-zinc-200 whitespace-nowrap">Stay Dates</th>
                  <th className="px-4 py-3 text-[11px] font-bold uppercase tracking-widest text-zinc-600 border border-zinc-200 whitespace-nowrap text-center">Guests</th>
                  <th className="px-4 py-3 text-[11px] font-bold uppercase tracking-widest text-zinc-600 border border-zinc-200 whitespace-nowrap text-right">Total Amount (₹)</th>
                  <th className="px-4 py-3 text-[11px] font-bold uppercase tracking-widest text-zinc-600 border border-zinc-200 whitespace-nowrap text-center">Payment</th>
                  <th className="px-4 py-3 text-[11px] font-bold uppercase tracking-widest text-zinc-600 border border-zinc-200 whitespace-nowrap text-center">Status</th>
                  <th className="px-4 py-3 text-[11px] font-bold uppercase tracking-widest text-zinc-600 border border-zinc-200 whitespace-nowrap text-center w-24">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-200">
                {bookings.map((b, index) => (
                  <tr key={b._id} className="hover:bg-zinc-50 transition-colors">
                    <td className="px-4 py-2 text-sm font-medium text-zinc-700 border border-zinc-200 text-center">{index + 1}</td>
                    <td className="px-4 py-2 border border-zinc-200 whitespace-nowrap">
                      <span className="text-[10px] text-zinc-500 font-bold uppercase tracking-widest border border-zinc-200 bg-zinc-50 px-2 py-0.5 rounded">{b._id.slice(-8)}</span>
                    </td>
                    <td className="px-4 py-2 border border-zinc-200 whitespace-nowrap">
                      <p className="text-sm font-bold text-zinc-900">{b.customerName}</p>
                      <p className="text-[10px] text-zinc-500">{b.customerMobile}</p>
                    </td>
                    <td className="px-4 py-2 border border-zinc-200 whitespace-nowrap">
                      <p className="text-sm font-bold text-zinc-800">Room {b.room?.roomNumber || 'N/A'}</p>
                      <p className="text-[10px] text-zinc-500">{b.room?.category?.name}</p>
                    </td>
                    <td className="px-4 py-2 border border-zinc-200 whitespace-nowrap">
                      <p className="text-[11px] text-zinc-700 font-bold">{new Date(b.checkInDate).toLocaleDateString()}</p>
                      <p className="text-[10px] text-zinc-400">to {new Date(b.checkOutDate).toLocaleDateString()}</p>
                    </td>
                    <td className="px-4 py-2 text-sm text-zinc-700 border border-zinc-200 text-center whitespace-nowrap">{b.numberOfGuests}</td>
                    <td className="px-4 py-2 text-sm font-black text-amber-600 border border-zinc-200 text-right whitespace-nowrap">₹{b.totalAmount}</td>
                    <td className="px-4 py-2 border border-zinc-200 text-center whitespace-nowrap">
                      <select 
                        value={b.paymentStatus} 
                        onChange={(e) => handlePaymentChange(b._id, e.target.value)}
                        className={`text-[10px] font-black uppercase tracking-widest px-2 py-1 rounded border cursor-pointer ${
                          b.paymentStatus === 'Paid' ? 'bg-emerald-50 text-emerald-700 border-emerald-200' : 'bg-rose-50 text-rose-700 border-rose-200'
                        }`}
                      >
                        <option value="Pending">Pending</option>
                        <option value="Paid">Paid</option>
                      </select>
                    </td>
                    <td className="px-4 py-2 border border-zinc-200 text-center whitespace-nowrap">
                      <select 
                        value={b.bookingStatus} 
                        onChange={(e) => handleStatusChange(b._id, e.target.value)}
                        className={`text-[10px] font-black uppercase tracking-widest px-2 py-1 rounded border cursor-pointer ${
                          b.bookingStatus === 'Confirm' ? 'bg-emerald-50 text-emerald-700 border-emerald-200' : 'bg-amber-50 text-amber-700 border-amber-200'
                        }`}
                      >
                        <option value="Pending">Pending</option>
                        <option value="Confirm">Confirm</option>
                        <option value="Cancelled">Cancelled</option>
                      </select>
                    </td>
                    <td className="px-4 py-2 border border-zinc-200 text-center whitespace-nowrap">
                      <button onClick={() => openDetailsModal(b)} className="p-1.5 bg-zinc-100 text-zinc-600 rounded hover:bg-amber-100 hover:text-amber-700 transition-colors">
                        <CiEdit size={18} />
                      </button>
                    </td>
                  </tr>
                ))}
                {bookings.length === 0 && (
                  <tr><td colSpan="10" className="p-8 text-center text-zinc-500 font-bold border border-zinc-200">No room bookings submitted yet.</td></tr>
                )}
              </tbody>
            </table>
          )}
        </div>
      </div>

      {/* Booking Details / Edit Modal */}
      {isModalOpen && selectedBooking && (
        <div className="fixed inset-0 z-50 flex items-start justify-center p-4 bg-zinc-900/60 backdrop-blur-sm overflow-y-auto pt-10 pb-10">
          <div className="bg-white rounded-[32px] sm:rounded-[40px] w-full max-w-2xl overflow-hidden shadow-2xl animate-scale-up my-8 p-6 sm:p-10">
            <div className="flex justify-between items-start mb-8">
              <div>
                <h3 className="text-xl sm:text-2xl font-black text-zinc-900">Reservation <span className="text-amber-600">#{selectedBooking._id.slice(-8).toUpperCase()}</span></h3>
                <p className="text-zinc-500 text-sm">Customer & booking auditing record.</p>
              </div>
              <button onClick={() => setIsModalOpen(false)} className="text-zinc-400 hover:text-zinc-600"><CiCirclePlus size={32} className="rotate-45" /></button>
            </div>

            <div className="space-y-6 bg-zinc-50 p-6 rounded border border-zinc-200/60">
              <div className="grid grid-cols-2 gap-4 text-sm font-bold">
                <div><span className="text-zinc-400 text-xs block uppercase">Customer</span> {selectedBooking.customerName}</div>
                <div><span className="text-zinc-400 text-xs block uppercase">Contact</span> {selectedBooking.customerMobile} | {selectedBooking.customerEmail}</div>
                <div><span className="text-zinc-400 text-xs block uppercase">Room</span> Room {selectedBooking.room?.roomNumber}</div>
                <div><span className="text-zinc-400 text-xs block uppercase">Guests</span> {selectedBooking.numberOfGuests} Guests</div>
                <div><span className="text-zinc-400 text-xs block uppercase">Check In</span> {new Date(selectedBooking.checkInDate).toLocaleDateString()}</div>
                <div><span className="text-zinc-400 text-xs block uppercase">Check Out</span> {new Date(selectedBooking.checkOutDate).toLocaleDateString()}</div>
                <div><span className="text-zinc-400 text-xs block uppercase">Special Requests</span> {selectedBooking.specialRequests || 'None'}</div>
                <div><span className="text-zinc-400 text-xs block uppercase">Total Payable</span> ₹{selectedBooking.totalAmount}</div>
              </div>
            </div>

            <div className="flex justify-end gap-4 mt-8">
              <button onClick={() => setIsModalOpen(false)} className="bg-zinc-900 text-white px-8 py-4 rounded font-bold uppercase tracking-widest">Done</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default RoomBookingManagement;
