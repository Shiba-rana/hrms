import { useState, useEffect } from 'react';
import { CiSearch, CiCircleCheck, CiNoWaitingSign, CiViewList } from 'react-icons/ci';
import API from '../../utils/api';

const TableBookingManagement = () => {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');

  useEffect(() => {
    fetchBookings();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [search]);

  async function fetchBookings() {
    setLoading(true);
    try {
      const { data } = await API.get(`/restaurant/table-bookings?search=${search}`);
      if (data.success) setBookings(data.data.bookings || []);
    } catch (err) {
      console.error("Error fetching table bookings:", err);
    } finally {
      setLoading(false);
    }
  }

  const updateBookingStatus = async (id, status) => {
    if (!window.confirm(`Mark booking as ${status}?`)) return;
    try {
      const { data } = await API.put(`/restaurant/table-bookings/${id}/status`, { bookingStatus: status });
      if (data.success) {
        fetchBookings();
      }
    } catch (err) {
      alert(err.response?.data?.message || 'Update failed');
    }
  };

  return (
    <div className="space-y-8 animate-fade-in-up">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h2 className="text-2xl sm:text-3xl font-black text-zinc-900">Table <span className="text-amber-600">Bookings</span></h2>
          <p className="text-zinc-500 font-medium text-sm sm:text-base">View and manage restaurant reservations.</p>
        </div>
      </div>

      <div className="bg-white rounded-md shadow-sm border border-zinc-100 overflow-hidden">
        <div className="p-6 sm:p-8 border-b border-zinc-50 flex items-center justify-between">
          <div className="relative w-full max-w-md">
            <CiSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-400" size={20} />
            <input 
              type="text" 
              placeholder="Search bookings..." 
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
                  <th className="px-4 py-3 text-[11px] font-bold uppercase tracking-widest text-zinc-600 border border-zinc-200 whitespace-nowrap">Booking Info</th>
                  <th className="px-4 py-3 text-[11px] font-bold uppercase tracking-widest text-zinc-600 border border-zinc-200 whitespace-nowrap">Customer</th>
                  <th className="px-4 py-3 text-[11px] font-bold uppercase tracking-widest text-zinc-600 border border-zinc-200 whitespace-nowrap">Table & Date</th>
                  <th className="px-4 py-3 text-[11px] font-bold uppercase tracking-widest text-zinc-600 border border-zinc-200 whitespace-nowrap">Occasion/Request</th>
                  <th className="px-4 py-3 text-[11px] font-bold uppercase tracking-widest text-zinc-600 border border-zinc-200 whitespace-nowrap text-center">Status</th>
                  <th className="px-4 py-3 text-[11px] font-bold uppercase tracking-widest text-zinc-600 border border-zinc-200 whitespace-nowrap text-center w-24">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-200">
                {bookings.map((booking, index) => (
                  <tr key={booking._id} className="hover:bg-zinc-50 transition-colors">
                    <td className="px-4 py-2 text-sm font-medium text-zinc-700 border border-zinc-200 text-center">{index + 1}</td>
                    <td className="px-4 py-2 border border-zinc-200 whitespace-nowrap">
                      <p className="text-sm font-bold text-zinc-900">ID: {booking.bookingId}</p>
                      <p className="text-[10px] text-zinc-500">{booking.numberOfGuests} Guests</p>
                    </td>
                    <td className="px-4 py-2 border border-zinc-200 whitespace-nowrap">
                      <p className="text-sm font-bold text-zinc-900">{booking.customerName}</p>
                      <p className="text-[10px] text-zinc-500">{booking.mobileNumber}</p>
                      <p className="text-[10px] text-zinc-500">{booking.email}</p>
                    </td>
                    <td className="px-4 py-2 border border-zinc-200 whitespace-nowrap">
                      <p className="text-sm font-bold text-zinc-900">Table {booking.table?.tableNumber}</p>
                      <p className="text-[10px] text-zinc-600">{new Date(booking.bookingDate).toLocaleDateString()} at {booking.bookingTime}</p>
                    </td>
                    <td className="px-4 py-2 text-sm text-zinc-600 border border-zinc-200 max-w-[200px] truncate">
                      <p className="font-bold">{booking.occasion || 'N/A'}</p>
                      <p className="text-[10px] truncate">{booking.specialRequest || 'No special requests'}</p>
                    </td>
                    <td className="px-4 py-2 border border-zinc-200 text-center whitespace-nowrap">
                      <p className="mb-1"><span className={`px-2 py-0.5 rounded text-[9px] font-bold uppercase tracking-widest ${booking.paymentStatus === 'Paid' ? 'bg-emerald-100 text-emerald-700' : 'bg-rose-100 text-rose-700'}`}>Pay: {booking.paymentStatus}</span></p>
                      <p><span className={`px-2 py-0.5 rounded text-[9px] font-bold uppercase tracking-widest ${booking.bookingStatus === 'Confirmed' ? 'bg-emerald-100 text-emerald-700' : booking.bookingStatus === 'Cancelled' ? 'bg-rose-100 text-rose-700' : 'bg-amber-100 text-amber-700'}`}>Book: {booking.bookingStatus}</span></p>
                    </td>
                    <td className="px-4 py-2 border border-zinc-200 text-center whitespace-nowrap">
                      <div className="flex justify-center gap-1">
                        <button className="p-1.5 bg-zinc-100 text-zinc-600 rounded hover:bg-amber-100 hover:text-amber-700 transition-colors" title="View Details">
                          <CiViewList size={18} />
                        </button>
                        {booking.bookingStatus !== 'Confirmed' && (
                          <button 
                            onClick={() => updateBookingStatus(booking._id, 'Confirmed')}
                            className="p-1.5 bg-zinc-100 text-zinc-600 rounded hover:bg-emerald-100 hover:text-emerald-700 transition-colors"
                            title="Confirm Booking"
                          >
                            <CiCircleCheck size={18} />
                          </button>
                        )}
                        {booking.bookingStatus !== 'Cancelled' && (
                          <button 
                            onClick={() => updateBookingStatus(booking._id, 'Cancelled')}
                            className="p-1.5 bg-zinc-100 text-zinc-600 rounded hover:bg-rose-100 hover:text-rose-700 transition-colors"
                            title="Cancel Booking"
                          >
                            <CiNoWaitingSign size={18} />
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
                {bookings.length === 0 && (
                  <tr>
                    <td colSpan="7" className="p-8 text-center text-zinc-500 font-bold border border-zinc-200">
                      No table bookings found.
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

export default TableBookingManagement;
