import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import {
  CiUser,
  CiPhone,
  CiMail,
  CiCalendarDate,
  CiReceipt,
  CiLogout,
  CiShoppingTag,
  CiCircleCheck,
  CiTimer,
} from "react-icons/ci";
import about_img from "../assets/about/about_img.avif";
import { useAuth } from "../context/AuthContext";
import API from "../utils/api";

const Dashboard = () => {
  const navigate = useNavigate();
  const { user, logout } = useAuth();
  const [activeTab, setActiveTab] = useState("profile");

  // Format date
  const memberSince = user?.createdAt ? new Date(user.createdAt).toLocaleDateString('en-US', { month: 'long', year: 'numeric' }) : "May 2024";

  const [userRoomBookings, setUserRoomBookings] = useState([]);
  const [userTableBookings, setUserTableBookings] = useState([]);
  const [loadingBookings, setLoadingBookings] = useState(false);

  useEffect(() => {
    if (!user) return;
    const fetchMyBookings = async () => {
      setLoadingBookings(true);
      try {
        const [roomsRes, tablesRes] = await Promise.all([
          API.get("/hotel/room-bookings"),
          API.get("/restaurant/table-bookings")
        ]);
        if (roomsRes.data.success && roomsRes.data.data?.bookings) {
          const formattedRooms = roomsRes.data.data.bookings.map(b => ({
            id: b.bookingId,
            roomNo: b.room?.roomNumber || "N/A",
            roomType: b.room?.roomType || "Luxury Room",
            checkIn: new Date(b.checkInDate).toLocaleDateString(),
            checkOut: new Date(b.checkOutDate).toLocaleDateString(),
            amount: `₹${b.totalAmount}`,
            status: b.bookingStatus === 'Confirm' ? 'Confirmed' : b.bookingStatus,
            paymentStatus: b.paymentStatus
          }));
          setUserRoomBookings(formattedRooms);
        }
        if (tablesRes.data.success && tablesRes.data.data?.bookings) {
          const formattedTables = tablesRes.data.data.bookings.map(b => ({
            id: b.bookingId,
            date: new Date(b.bookingDate).toLocaleDateString(),
            time: b.bookingTime,
            guests: String(b.numberOfGuests),
            tableNo: b.table?.tableNumber || "TBD",
            status: b.bookingStatus === 'confirm' ? 'Confirmed' : (b.bookingStatus === 'pending' ? 'Pending' : b.bookingStatus)
          }));
          setUserTableBookings(formattedTables);
        }
      } catch (error) {
        console.error("Error fetching user bookings:", error);
      } finally {
        setLoadingBookings(false);
      }
    };
    fetchMyBookings();
  }, [user]);

  const handleLogout = async () => {
    await logout();
    navigate("/login");
  };

  if (!user) return null;

  const avatarUrl = `https://ui-avatars.com/api/?name=${encodeURIComponent(user.fullName)}&background=d97706&color=fff&size=128`;

  return (
    <div className="bg-zinc-50 min-h-screen font-geist">
      {/* Header Banner */}
      <div className="relative h-64 bg-zinc-900 overflow-hidden">
        <img 
          src={about_img} 
          alt="Dashboard Cover" 
          className="w-full h-full object-cover opacity-40 grayscale"
        />
        <div className="absolute inset-0 bg-linear-to-b from-transparent to-zinc-900/90"></div>
        <div className="absolute bottom-8 left-8 md:left-24 flex items-end gap-6">
          <div className="relative">
            <img 
              src={user.profileImage ? `${import.meta.env.VITE_API_URL.replace('/api', '')}/${user.profileImage}` : avatarUrl} 
              alt="User Avatar" 
              className="w-25 h-25 rounded-3xl border-4 border-white shadow-2xl relative z-10 object-cover"
            />
            <div className="absolute -bottom-1 -right-1 w-6 h-6 bg-emerald-500 rounded-full border-4 border-white z-20"></div>
          </div>
          <div className="pb-2">
            <h1 className="text-3xl font-semibold text-white mb-1">{user.fullName}</h1>
            <p className="text-zinc-400 font-semibold text-[12px] tracking-widest uppercase flex items-center gap-2">
              <CiShoppingTag className="text-amber-500" /> {user.role === 'customer' ? 'Premium Member' : user.role.replace('_', ' ')} • Since {memberSince}
            </p>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 md:px-8 lg:px-24 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Sidebar Navigation */}
          <aside className="lg:col-span-3 space-y-4">
            {[
              { id: "profile", label: "My Profile", icon: <CiUser size={22} /> },
              { id: "rooms", label: "Room Bookings", icon: <CiCalendarDate size={22} /> },
              { id: "tables", label: "Table Bookings", icon: <CiReceipt size={22} /> },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`w-full flex items-center gap-4 px-6 py-4 rounded-2xl font-semibold transition-all ${
                  activeTab === tab.id
                    ? "bg-amber-600 text-white"
                    : "bg-white text-zinc-500 hover:bg-zinc-100"
                }`}
              >
                {tab.icon}
                {tab.label}
              </button>
            ))}
            
            <div className="pt-8 mt-8 border-t border-zinc-200">
              <button 
                onClick={handleLogout}
                className="w-full flex items-center gap-4 px-6 py-4 rounded-2xl font-semibold text-rose-500 hover:bg-rose-50 transition-all"
              >
                <CiLogout size={22} />
                Logout Account
              </button>
            </div>
          </aside>

          {/* Main Content Area */}
          <main className="lg:col-span-9">
            {/* My Profile */}
            {activeTab === "profile" && (
              <div className="bg-white rounded-[40px] p-8 md:p-12 shadow-xl shadow-zinc-200/50 border border-zinc-100 animate-fade-in-up">
                <h2 className="text-3xl font-semibold text-zinc-900 mb-10">Personal <span className="text-amber-600">Information</span></h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="space-y-2">
                    <label className="flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-zinc-400">
                      <CiUser className="text-amber-600" /> Full Name
                    </label>
                    <div className="px-6 py-4 bg-zinc-50 rounded-2xl font-medium text-zinc-800 text-lg border border-zinc-100">
                      {user.fullName}
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-zinc-400">
                      <CiPhone className="text-amber-600" /> Mobile Number
                    </label>
                    <div className="px-6 py-4 bg-zinc-50 rounded-2xl font-medium text-zinc-800 text-lg border border-zinc-100">
                      {user.phoneNumber ? `+91 ${user.phoneNumber}` : "Not provided"}
                    </div>
                  </div>
                  <div className="space-y-2 md:col-span-2">
                    <label className="flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-zinc-400">
                      <CiMail className="text-amber-600" /> Email Address
                    </label>
                    <div className="px-6 py-4 bg-zinc-50 rounded-2xl font-medium text-zinc-800 text-lg border border-zinc-100">
                      {user.email}
                    </div>
                  </div>
                </div>
                <div className="mt-12 p-6 bg-amber-50 rounded-3xl border border-amber-100 flex items-center gap-4">
                  <CiCircleCheck size={24} className="text-amber-600 shrink-0" />
                  <p className="text-sm font-medium text-amber-900">
                    Your account is verified and secure. Profile changes require secondary verification.
                  </p>
                </div>
              </div>
            )}

            {/* Room Bookings */}
            {activeTab === "rooms" && (
              <div className="space-y-6 animate-fade-in-up">
                <h2 className="text-3xl font-semibold text-zinc-900 mb-4 px-4">Room <span className="text-amber-600">Reservations</span></h2>
                {loadingBookings ? (
                  <div className="flex justify-center items-center py-16">
                    <div className="animate-spin rounded-full h-10 w-10 border-t-2 border-b-2 border-amber-600"></div>
                  </div>
                ) : userRoomBookings.length === 0 ? (
                  <div className="bg-white rounded-[40px] p-12 text-center border border-zinc-100">
                    <p className="text-zinc-500 font-semibold mb-4">You have no room reservations yet.</p>
                  </div>
                ) : (
                  <div className="overflow-hidden bg-white rounded-md shadow-xl shadow-zinc-200/50 border border-zinc-100">
                    <table className="w-full text-left">
                      <thead className="bg-zinc-50 border-b border-zinc-100">
                        <tr>
                          <th className="px-8 py-6 text-[10px] font-semibold uppercase tracking-[0.2em] text-zinc-400">ID / Room</th>
                          <th className="px-8 py-6 text-[10px] font-semibold uppercase tracking-[0.2em] text-zinc-400">Stay Dates</th>
                          <th className="px-8 py-6 text-[10px] font-semibold uppercase tracking-[0.2em] text-zinc-400">Amount</th>
                          <th className="px-8 py-6 text-[10px] font-semibold uppercase tracking-[0.2em] text-zinc-400">Status</th>
                          <th className="px-8 py-6 text-[10px] font-semibold uppercase tracking-[0.2em] text-zinc-400">Action</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-zinc-50">
                        {userRoomBookings.map((booking) => (
                          <tr key={booking.id} className="hover:bg-zinc-50/50 transition-colors">
                            <td className="px-8 py-8">
                              <p className="font-semibold text-zinc-800 mb-1">{booking.id}</p>
                              <p className="text-sm text-zinc-500 font-medium">{booking.roomType} (Room {booking.roomNo})</p>
                            </td>
                            <td className="px-8 py-8">
                              <p className="font-semibold text-zinc-800">{booking.checkIn} - {booking.checkOut}</p>
                              <p className="text-sm text-zinc-500 font-medium">Stay Duration</p>
                            </td>
                            <td className="px-8 py-8">
                              <p className="font-semibold text-amber-600 text-base">{booking.amount}</p>
                            </td>
                            <td className="px-8 py-8">
                              <div className="flex gap-2">
                                <span className={`px-2 py-0.5 rounded-full text-[8px] font-semibold uppercase tracking-tighter ${
                                  booking.status === 'Confirmed' ? 'bg-emerald-100 text-emerald-600' : 'bg-amber-100 text-amber-600'
                                }`}>
                                  {booking.status}
                                </span>
                                {booking.paymentStatus && (
                                  <span className={`px-2 py-0.5 rounded-full text-[8px] font-semibold uppercase tracking-tighter ${
                                    booking.paymentStatus === 'Paid' ? 'bg-blue-100 text-blue-600' : 'bg-rose-100 text-rose-600'
                                  }`}>
                                    {booking.paymentStatus}
                                  </span>
                                )}
                              </div>
                            </td>
                            <td className="px-8 py-8">
                              <button className="text-amber-600 font-semibold text-xs uppercase tracking-widest hover:underline">View Receipt</button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>
            )}

            {/* Table Bookings */}
            {activeTab === "tables" && (
              <div className="space-y-6 animate-fade-in-up">
                <h2 className="text-3xl font-semibold text-zinc-900 mb-4 px-4">Dining <span className="text-[#E0724A]">Bookings</span></h2>
                {loadingBookings ? (
                  <div className="flex justify-center items-center py-16">
                    <div className="animate-spin rounded-full h-10 w-10 border-t-2 border-b-2 border-amber-600"></div>
                  </div>
                ) : userTableBookings.length === 0 ? (
                  <div className="bg-white rounded-[40px] p-12 text-center border border-zinc-100">
                    <p className="text-zinc-500 font-semibold mb-4">You have no dining reservations yet.</p>
                  </div>
                ) : (
                  <div className="overflow-hidden bg-white rounded-md shadow-xl shadow-zinc-200/50 border border-zinc-100">
                    <table className="w-full text-left">
                      <thead className="bg-zinc-50 border-b border-zinc-100">
                        <tr>
                          <th className="px-8 py-6 text-[10px] font-semibold uppercase tracking-[0.2em] text-zinc-400">ID / Status</th>
                          <th className="px-8 py-6 text-[10px] font-semibold uppercase tracking-[0.2em] text-zinc-400">Date & Time</th>
                          <th className="px-8 py-6 text-[10px] font-semibold uppercase tracking-[0.2em] text-zinc-400">Guests / Table</th>
                          <th className="px-8 py-6 text-[10px] font-semibold uppercase tracking-[0.2em] text-zinc-400">Action</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-zinc-50">
                        {userTableBookings.map((booking) => (
                          <tr key={booking.id} className="hover:bg-zinc-50/50 transition-colors">
                            <td className="px-8 py-8">
                              <p className="font-semibold text-zinc-800 mb-1">{booking.id}</p>
                              <span className={`px-2 py-0.5 rounded-full text-[8px] font-semibold uppercase tracking-tighter ${
                                booking.status === 'Confirmed' ? 'bg-emerald-100 text-emerald-600' : 'bg-amber-100 text-amber-600'
                              }`}>
                                {booking.status}
                              </span>
                            </td>
                            <td className="px-8 py-8">
                              <p className="font-semibold text-zinc-800">{booking.date}</p>
                              <p className="text-sm text-zinc-500 font-medium flex items-center gap-1">
                                <CiTimer className="text-amber-600" /> {booking.time}
                              </p>
                            </td>
                            <td className="px-8 py-8">
                              <p className="font-semibold text-zinc-800">{booking.guests} Guests</p>
                              <p className="text-sm text-zinc-500 font-medium">Table No. {booking.tableNo}</p>
                            </td>
                            <td className="px-8 py-8">
                              <button className="text-amber-600 font-semibold text-xs uppercase tracking-widest hover:underline">View Receipt</button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>
            )}
          </main>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
