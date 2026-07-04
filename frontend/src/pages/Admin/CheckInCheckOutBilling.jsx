import { useState, useEffect } from 'react';
import { 
  CiBank, 
  CiCirclePlus, 
  CiReceipt
} from 'react-icons/ci';
import API from '../../utils/api';

const CheckInCheckOutBilling = () => {
  const [activeTab, setActiveTab] = useState('stays'); // 'stays', 'invoices'
  const [stays, setStays] = useState([]);
  const [invoices, setInvoices] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [rooms, setRooms] = useState([]);
  const [loading, setLoading] = useState(true);

  // Modals
  const [isCheckInModalOpen, setIsCheckInModalOpen] = useState(false);
  const [isCheckoutModalOpen, setIsCheckoutModalOpen] = useState(false);
  const [selectedStay, setSelectedStay] = useState(null);

  // Forms
  const [checkInForm, setCheckInForm] = useState({
    booking: '',
    room: '',
    guestVerificationStatus: 'Verified',
    depositAmount: 0
  });
  const [idProofFile, setIdProofFile] = useState(null);

  const [invoiceForm, setInvoiceForm] = useState({
    roomCharges: 0,
    foodCharges: 0,
    serviceCharges: 0,
    extraCharges: 0,
    taxAmount: 0,
    advancePaid: 0,
    paymentMode: 'Credit Card'
  });

  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  useEffect(() => {
    fetchData();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeTab]);

  async function fetchData() {
    setLoading(true);
    try {
      if (activeTab === 'stays') {
        const [stayRes, bookRes, roomRes] = await Promise.all([
          API.get('/hotel/checkin-checkout'),
          API.get('/hotel/room-bookings'),
          API.get('/hotel/rooms')
        ]);
        if (stayRes.data.success) setStays(stayRes.data.data || []);
        if (bookRes.data.success) setBookings(bookRes.data.data.bookings || []);
        if (roomRes.data.success) setRooms(roomRes.data.data.rooms || []);
      } else {
        const { data } = await API.get('/hotel/invoices');
        if (data.success) setInvoices(data.data || []);
      }
    } catch (err) {
      console.error(`Error fetching ${activeTab}:`, err);
    } finally {
      setLoading(false);
    }
  }

  const handleCheckInChange = (e) => {
    const { name, value } = e.target;
    setCheckInForm(prev => ({ ...prev, [name]: value }));
  };

  const handleInvoiceChange = (e) => {
    const { name, value } = e.target;
    setInvoiceForm(prev => ({ ...prev, [name]: Number(value) || value }));
  };

  const handleCheckInSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    const form = new FormData();
    Object.keys(checkInForm).forEach(key => form.append(key, checkInForm[key]));
    if (idProofFile) form.append('idProof', idProofFile);

    try {
      const { data } = await API.post('/hotel/checkin-checkout', form, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });
      if (data.success) {
        setSuccess('Guest checked in successfully!');
        setIsCheckInModalOpen(false);
        setCheckInForm({ booking: '', room: '', guestVerificationStatus: 'Verified', depositAmount: 0 });
        setIdProofFile(null);
        fetchData();
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Check-in failed');
    }
  };

  const openCheckoutModal = (stay) => {
    setSelectedStay(stay);
    const deposit = Number(stay.depositAmount) || 0;
    setInvoiceForm({
      roomCharges: 2500, // sample default
      foodCharges: 0,
      serviceCharges: 0,
      extraCharges: 0,
      taxAmount: 450,
      advancePaid: deposit,
      paymentMode: 'Credit Card'
    });
    setIsCheckoutModalOpen(true);
  };

  const handleCheckoutSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    const subtotal = invoiceForm.roomCharges + invoiceForm.foodCharges + invoiceForm.serviceCharges + invoiceForm.extraCharges + invoiceForm.taxAmount;
    const finalPayable = Math.max(0, subtotal - invoiceForm.advancePaid);

    const invoiceData = {
      stayRecord: selectedStay._id,
      roomCharges: invoiceForm.roomCharges,
      foodCharges: invoiceForm.foodCharges,
      serviceCharges: invoiceForm.serviceCharges,
      extraCharges: invoiceForm.extraCharges,
      taxAmount: invoiceForm.taxAmount,
      advancePaid: invoiceForm.advancePaid,
      finalPayableAmount: finalPayable,
      paymentMode: invoiceForm.paymentMode
    };

    try {
      // 1. Generate Invoice
      const invRes = await API.post('/hotel/invoices', invoiceData);
      // 2. Checkout Stay Record
      const outRes = await API.put(`/hotel/checkin-checkout/${selectedStay._id}/checkout`);
      
      if (invRes.data.success && outRes.data.success) {
        setSuccess(`Checkout complete! Invoice generated (Payable: ₹${finalPayable})`);
        setIsCheckoutModalOpen(false);
        fetchData();
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Checkout / Billing failed');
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
          <h2 className="text-2xl sm:text-3xl font-black text-zinc-900">Front Desk <span className="text-amber-600">& Billing</span></h2>
          <p className="text-zinc-500 font-medium text-sm sm:text-base">Check in guests, manage active stays, and generate checkout invoices.</p>
        </div>
        <button 
          onClick={() => setIsCheckInModalOpen(true)}
          className="flex items-center gap-2 bg-amber-600 hover:bg-amber-700 text-white px-5 py-3 rounded font-bold shadow-lg text-sm justify-center"
        >
          <CiCirclePlus size={24} /> New Check-In
        </button>
      </div>

      <div className="flex gap-2">
        <button 
          onClick={() => setActiveTab('stays')} 
          className={`flex items-center gap-2 px-6 py-3 rounded font-bold text-sm transition-all ${activeTab === 'stays' ? 'bg-zinc-900 text-white' : 'bg-white text-zinc-500 border border-zinc-200 hover:bg-zinc-50'}`}
        >
          <CiBank size={20} /> Active Stays ({stays.filter(s => s.checkOutStatus === 'Checked-In').length})
        </button>
        <button 
          onClick={() => setActiveTab('invoices')} 
          className={`flex items-center gap-2 px-6 py-3 rounded font-bold text-sm transition-all ${activeTab === 'invoices' ? 'bg-zinc-900 text-white' : 'bg-white text-zinc-500 border border-zinc-200 hover:bg-zinc-50'}`}
        >
          <CiReceipt size={20} /> Final Invoices & Bills
        </button>
      </div>

      {/* Stays Table */}
      {activeTab === 'stays' && (
        <div className="bg-white rounded-md shadow-sm border border-zinc-100 overflow-hidden">
          <div className="overflow-x-auto">
            {loading ? <div className="p-8 text-center text-zinc-500 font-bold">Loading active stays...</div> : (
              <table className="w-full text-left border-collapse border border-zinc-200">
                <thead className="bg-zinc-100">
                  <tr>
                    <th className="px-4 py-3 text-[11px] font-bold uppercase tracking-widest text-zinc-600 border border-zinc-200 w-12 text-center whitespace-nowrap">Sl No.</th>
                    <th className="px-4 py-3 text-[11px] font-bold uppercase tracking-widest text-zinc-600 border border-zinc-200 whitespace-nowrap">Guest Details</th>
                    <th className="px-4 py-3 text-[11px] font-bold uppercase tracking-widest text-zinc-600 border border-zinc-200 whitespace-nowrap">Booking ID</th>
                    <th className="px-4 py-3 text-[11px] font-bold uppercase tracking-widest text-zinc-600 border border-zinc-200 whitespace-nowrap">Room No</th>
                    <th className="px-4 py-3 text-[11px] font-bold uppercase tracking-widest text-zinc-600 border border-zinc-200 whitespace-nowrap">Check-In Time</th>
                    <th className="px-4 py-3 text-[11px] font-bold uppercase tracking-widest text-zinc-600 border border-zinc-200 whitespace-nowrap text-right">Deposit (₹)</th>
                    <th className="px-4 py-3 text-[11px] font-bold uppercase tracking-widest text-zinc-600 border border-zinc-200 whitespace-nowrap text-center">Status</th>
                    <th className="px-4 py-3 text-[11px] font-bold uppercase tracking-widest text-zinc-600 border border-zinc-200 whitespace-nowrap text-center w-24">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-zinc-200">
                  {stays.map((s, index) => (
                    <tr key={s._id} className="hover:bg-zinc-50 transition-colors">
                      <td className="px-4 py-2 text-sm font-medium text-zinc-700 border border-zinc-200 text-center">{index + 1}</td>
                      <td className="px-4 py-2 text-sm font-bold text-zinc-900 border border-zinc-200 whitespace-nowrap">{s.booking?.customerName || 'Walk-in Guest'}</td>
                      <td className="px-4 py-2 border border-zinc-200 whitespace-nowrap">
                        <span className="text-[10px] text-zinc-500 font-bold uppercase tracking-widest border border-zinc-200 bg-zinc-50 px-2 py-0.5 rounded">{s._id.slice(-8)}</span>
                      </td>
                      <td className="px-4 py-2 text-sm font-black text-zinc-800 border border-zinc-200 whitespace-nowrap">Room {s.room?.roomNumber}</td>
                      <td className="px-4 py-2 text-sm text-zinc-600 border border-zinc-200 whitespace-nowrap">{new Date(s.checkInDateTime).toLocaleString()}</td>
                      <td className="px-4 py-2 text-sm font-bold text-emerald-600 border border-zinc-200 text-right whitespace-nowrap">₹{s.depositAmount}</td>
                      <td className="px-4 py-2 border border-zinc-200 text-center whitespace-nowrap">
                        <span className={`px-2 py-1 rounded text-[10px] font-bold uppercase tracking-widest ${s.checkOutStatus === 'Checked-In' ? 'bg-blue-100 text-blue-700' : 'bg-zinc-100 text-zinc-600'}`}>
                          {s.checkOutStatus}
                        </span>
                      </td>
                      <td className="px-4 py-2 border border-zinc-200 text-center whitespace-nowrap">
                        {s.checkOutStatus === 'Checked-In' && (
                          <button onClick={() => openCheckoutModal(s)} className="bg-zinc-900 hover:bg-amber-600 text-white font-bold text-[10px] uppercase tracking-widest px-3 py-1.5 rounded transition-all">
                            Checkout
                          </button>
                        )}
                      </td>
                    </tr>
                  ))}
                  {stays.length === 0 && <tr><td colSpan="8" className="p-8 text-center text-zinc-500 font-bold border border-zinc-200">No guest check-in records found.</td></tr>}
                </tbody>
              </table>
            )}
          </div>
        </div>
      )}

      {/* Invoices Table */}
      {activeTab === 'invoices' && (
        <div className="bg-white rounded-md shadow-sm border border-zinc-100 overflow-hidden">
          <div className="overflow-x-auto">
            {loading ? <div className="p-8 text-center text-zinc-500 font-bold">Loading billing invoices...</div> : (
              <table className="w-full text-left border-collapse border border-zinc-200">
                <thead className="bg-zinc-100">
                  <tr>
                    <th className="px-4 py-3 text-[11px] font-bold uppercase tracking-widest text-zinc-600 border border-zinc-200 w-12 text-center whitespace-nowrap">Sl No.</th>
                    <th className="px-4 py-3 text-[11px] font-bold uppercase tracking-widest text-zinc-600 border border-zinc-200 whitespace-nowrap">Invoice #</th>
                    <th className="px-4 py-3 text-[11px] font-bold uppercase tracking-widest text-zinc-600 border border-zinc-200 whitespace-nowrap">Guest</th>
                    <th className="px-4 py-3 text-[11px] font-bold uppercase tracking-widest text-zinc-600 border border-zinc-200 whitespace-nowrap">Room No</th>
                    <th className="px-4 py-3 text-[11px] font-bold uppercase tracking-widest text-zinc-600 border border-zinc-200 whitespace-nowrap text-right">Charges (+Tax) (₹)</th>
                    <th className="px-4 py-3 text-[11px] font-bold uppercase tracking-widest text-zinc-600 border border-zinc-200 whitespace-nowrap text-right">Advance (₹)</th>
                    <th className="px-4 py-3 text-[11px] font-bold uppercase tracking-widest text-zinc-600 border border-zinc-200 whitespace-nowrap text-right">Payable (₹)</th>
                    <th className="px-4 py-3 text-[11px] font-bold uppercase tracking-widest text-zinc-600 border border-zinc-200 whitespace-nowrap text-center">Payment Mode</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-zinc-200">
                  {invoices.map((inv, index) => (
                    <tr key={inv._id} className="hover:bg-zinc-50 transition-colors">
                      <td className="px-4 py-2 text-sm font-medium text-zinc-700 border border-zinc-200 text-center">{index + 1}</td>
                      <td className="px-4 py-2 text-sm font-black text-zinc-900 border border-zinc-200 whitespace-nowrap">{inv.invoiceNumber}</td>
                      <td className="px-4 py-2 text-sm font-bold text-zinc-800 border border-zinc-200 whitespace-nowrap">{inv.stayRecord?.booking?.customerName || 'Guest'}</td>
                      <td className="px-4 py-2 text-sm text-zinc-600 border border-zinc-200 whitespace-nowrap">Room {inv.stayRecord?.room?.roomNumber}</td>
                      <td className="px-4 py-2 text-sm font-bold text-zinc-600 border border-zinc-200 text-right whitespace-nowrap">
                        {inv.roomCharges + inv.foodCharges + inv.serviceCharges + inv.extraCharges} (+{inv.taxAmount})
                      </td>
                      <td className="px-4 py-2 text-sm font-bold text-emerald-600 border border-zinc-200 text-right whitespace-nowrap">{inv.advancePaid}</td>
                      <td className="px-4 py-2 text-sm font-black text-rose-600 border border-zinc-200 text-right whitespace-nowrap">{inv.finalPayableAmount}</td>
                      <td className="px-4 py-2 text-sm font-bold text-zinc-700 border border-zinc-200 text-center whitespace-nowrap">{inv.paymentMode}</td>
                    </tr>
                  ))}
                  {invoices.length === 0 && <tr><td colSpan="8" className="p-8 text-center text-zinc-500 font-bold border border-zinc-200">No invoices generated yet.</td></tr>}
                </tbody>
              </table>
            )}
          </div>
        </div>
      )}

      {/* Check-In Modal */}
      {isCheckInModalOpen && (
        <div className="fixed inset-0 z-50 flex items-start justify-center p-4 bg-zinc-900/60 backdrop-blur-sm overflow-y-auto pt-10 pb-10">
          <div className="bg-white rounded-[32px] sm:rounded-[40px] w-full max-w-lg p-6 sm:p-10 shadow-2xl animate-scale-up my-8">
            <div className="flex justify-between items-start mb-8">
              <h3 className="text-xl sm:text-2xl font-black text-zinc-900">New <span className="text-amber-600">Check-In</span></h3>
              <button onClick={() => setIsCheckInModalOpen(false)} className="text-zinc-400"><CiCirclePlus size={32} className="rotate-45" /></button>
            </div>
            {error && <div className="mb-6 p-4 bg-rose-50 text-rose-600 rounded text-sm font-bold border border-rose-100">{error}</div>}

            <form onSubmit={handleCheckInSubmit} className="space-y-4">
              <div className="space-y-2">
                <label className="text-xs font-black text-zinc-400 uppercase tracking-widest">Link Reservation</label>
                <select name="booking" required value={checkInForm.booking} onChange={handleCheckInChange} className="w-full px-5 py-3.5 bg-zinc-50 border border-zinc-200 rounded font-bold text-sm appearance-none cursor-pointer">
                  <option value="">-- Choose Booking --</option>
                  {bookings.map(b => (<option key={b._id} value={b._id}>{b.customerName} (Room {b.room?.roomNumber})</option>))}
                </select>
              </div>
              <div className="space-y-2">
                <label className="text-xs font-black text-zinc-400 uppercase tracking-widest">Confirm Room</label>
                <select name="room" required value={checkInForm.room} onChange={handleCheckInChange} className="w-full px-5 py-3.5 bg-zinc-50 border border-zinc-200 rounded font-bold text-sm appearance-none cursor-pointer">
                  <option value="">-- Choose Room --</option>
                  {rooms.map(r => (<option key={r._id} value={r._id}>Room {r.roomNumber} ({r.status})</option>))}
                </select>
              </div>
              <div className="space-y-2">
                <label className="text-xs font-black text-zinc-400 uppercase tracking-widest">Verification Status</label>
                <select name="guestVerificationStatus" value={checkInForm.guestVerificationStatus} onChange={handleCheckInChange} className="w-full px-5 py-3.5 bg-zinc-50 border border-zinc-200 rounded font-bold text-sm appearance-none cursor-pointer">
                  <option value="Verified">Verified</option>
                  <option value="Pending">Pending</option>
                </select>
              </div>
              <div className="space-y-2">
                <label className="text-xs font-black text-zinc-400 uppercase tracking-widest">Deposit Paid (₹)</label>
                <input type="number" name="depositAmount" required value={checkInForm.depositAmount} onChange={handleCheckInChange} className="w-full px-5 py-3.5 bg-zinc-50 border border-zinc-200 rounded font-bold text-sm" />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-black text-zinc-400 uppercase tracking-widest">Upload ID Proof (Passport, Driving License, Aadhar)</label>
                <input type="file" required accept="image/*,.pdf" onChange={(e) => setIdProofFile(e.target.files[0])} className="w-full px-5 py-3 bg-zinc-50 border border-zinc-200 rounded text-sm" />
              </div>
              <div className="pt-4">
                <button type="submit" className="w-full bg-zinc-900 hover:bg-black text-white py-4 rounded font-black uppercase tracking-widest">Check In Guest</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Checkout & Billing Modal */}
      {isCheckoutModalOpen && selectedStay && (
        <div className="fixed inset-0 z-50 flex items-start justify-center p-4 bg-zinc-900/60 backdrop-blur-sm overflow-y-auto pt-10 pb-10">
          <div className="bg-white rounded-[32px] sm:rounded-[40px] w-full max-w-xl p-6 sm:p-10 shadow-2xl animate-scale-up my-8">
            <div className="flex justify-between items-start mb-8">
              <h3 className="text-xl sm:text-2xl font-black text-zinc-900">Checkout <span className="text-amber-600">& Billing</span></h3>
              <button onClick={() => setIsCheckoutModalOpen(false)} className="text-zinc-400"><CiCirclePlus size={32} className="rotate-45" /></button>
            </div>
            {error && <div className="mb-6 p-4 bg-rose-50 text-rose-600 rounded text-sm font-bold border border-rose-100">{error}</div>}

            <form onSubmit={handleCheckoutSubmit} className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-xs font-black text-zinc-400 uppercase tracking-widest">Room Charges (₹)</label>
                  <input type="number" name="roomCharges" required value={invoiceForm.roomCharges} onChange={handleInvoiceChange} className="w-full px-5 py-3 bg-zinc-50 border border-zinc-200 rounded font-bold text-sm" />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-black text-zinc-400 uppercase tracking-widest">Food Charges (₹)</label>
                  <input type="number" name="foodCharges" required value={invoiceForm.foodCharges} onChange={handleInvoiceChange} className="w-full px-5 py-3 bg-zinc-50 border border-zinc-200 rounded font-bold text-sm" />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-black text-zinc-400 uppercase tracking-widest">Service Charges (₹)</label>
                  <input type="number" name="serviceCharges" required value={invoiceForm.serviceCharges} onChange={handleInvoiceChange} className="w-full px-5 py-3 bg-zinc-50 border border-zinc-200 rounded font-bold text-sm" />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-black text-zinc-400 uppercase tracking-widest">Extra Charges (₹)</label>
                  <input type="number" name="extraCharges" required value={invoiceForm.extraCharges} onChange={handleInvoiceChange} className="w-full px-5 py-3 bg-zinc-50 border border-zinc-200 rounded font-bold text-sm" />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-black text-zinc-400 uppercase tracking-widest">Tax (GST) Amount (₹)</label>
                  <input type="number" name="taxAmount" required value={invoiceForm.taxAmount} onChange={handleInvoiceChange} className="w-full px-5 py-3 bg-zinc-50 border border-zinc-200 rounded font-bold text-sm" />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-black text-zinc-400 uppercase tracking-widest">Advance / Deposit Paid (₹)</label>
                  <input type="number" name="advancePaid" required value={invoiceForm.advancePaid} onChange={handleInvoiceChange} className="w-full px-5 py-3 bg-zinc-50 border border-zinc-200 rounded font-bold text-sm" />
                </div>
                <div className="space-y-2 col-span-2">
                  <label className="text-xs font-black text-zinc-400 uppercase tracking-widest">Payment Mode</label>
                  <select name="paymentMode" value={invoiceForm.paymentMode} onChange={handleInvoiceChange} className="w-full px-5 py-3.5 bg-zinc-50 border border-zinc-200 rounded font-bold text-sm appearance-none cursor-pointer">
                    <option value="Cash">Cash</option>
                    <option value="Credit Card">Credit Card</option>
                    <option value="Debit Card">Debit Card</option>
                    <option value="UPI">UPI</option>
                    <option value="Bank Transfer">Bank Transfer</option>
                  </select>
                </div>
              </div>

              <div className="p-4 bg-amber-50 rounded border border-amber-200/60 mt-6 text-amber-950 flex justify-between items-center">
                <span className="font-bold text-sm">Calculated Final Payable:</span>
                <span className="text-xl font-black">
                  ₹{Math.max(0, invoiceForm.roomCharges + invoiceForm.foodCharges + invoiceForm.serviceCharges + invoiceForm.extraCharges + invoiceForm.taxAmount - invoiceForm.advancePaid)}
                </span>
              </div>

              <div className="pt-4">
                <button type="submit" className="w-full bg-zinc-900 hover:bg-black text-white py-4 rounded font-black uppercase tracking-widest shadow-xl">Complete Checkout & Generate Invoice</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default CheckInCheckOutBilling;
