import { useState, useEffect } from 'react';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer,
  PieChart, Pie, Cell, LineChart, Line
} from 'recharts';
import { 
  CiHome, 
  CiCalendarDate, 
  CiUser, 
  CiWallet, 
  CiPizza,
  CiMemoPad
} from 'react-icons/ci';
import API from '../../utils/api';
import { useAuth } from '../../context/AuthContext';

const COLORS = ['#d97706', '#10b981', '#ef4444', '#3b82f6', '#8b5cf6'];

const AdminDashboard = () => {
  const { user } = useAuth();
  const role = user?.role;
  const [stats, setStats] = useState(null);
  const [revenueData, setRevenueData] = useState([]);
  const [bookingData, setBookingData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [trendPeriod, setTrendPeriod] = useState('monthly');
  const [weeklyBookingData, setWeeklyBookingData] = useState([]);

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        const [statsRes, revenueRes, bookingRes] = await Promise.all([
          API.get('/reports/dashboard'),
          API.get('/reports/monthly-revenue'),
          API.get('/reports/booking-stats')
        ]);

        if (statsRes.data.success) setStats(statsRes.data.data);
        
        // Format revenue data for Recharts
        if (revenueRes.data.success) {
          const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
          const formattedRevenue = months.map((month, index) => {
            const hRev = (revenueRes.data.data?.hotelRevenue || []).find(r => r?._id === index + 1)?.total || 0;
            const rRev = (revenueRes.data.data?.restaurantRevenue || []).find(r => r?._id === index + 1)?.total || 0;
            return { name: month, Hotel: hRev, Restaurant: rRev };
          });
          setRevenueData(formattedRevenue);
        }

        // Format booking data for Recharts
        if (bookingRes.data.success) {
          const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
          const formattedBooking = months.map((month, index) => {
            const rBook = (bookingRes.data.data?.roomBookings || []).find(b => b?._id === index + 1)?.count || 0;
            const tBook = (bookingRes.data.data?.tableBookings || []).find(b => b?._id === index + 1)?.count || 0;
            return { name: month, Rooms: rBook, Tables: tBook };
          });
          setBookingData(formattedBooking);

          // Format weekly booking data for Recharts
          const reorderedDays = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
          const dayIdMap = { 'Sun': 1, 'Mon': 2, 'Tue': 3, 'Wed': 4, 'Thu': 5, 'Fri': 6, 'Sat': 7 };
          const formattedWeeklyBooking = reorderedDays.map(dayName => {
            const dayId = dayIdMap[dayName];
            const rBook = (bookingRes.data.data?.roomBookingsWeekly || []).find(b => b?._id === dayId)?.count || 0;
            const tBook = (bookingRes.data.data?.tableBookingsWeekly || []).find(b => b?._id === dayId)?.count || 0;
            return { name: dayName, Rooms: rBook, Tables: tBook };
          });
          setWeeklyBookingData(formattedWeeklyBooking);
        }
      } catch (error) {
        console.error("Error fetching dashboard data:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchDashboardData();
  }, []);

  if (loading) {
    return (
      <div className="h-96 flex items-center justify-center">
        <div className="animate-spin rounded h-12 w-12 border-t-2 border-b-2 border-amber-600"></div>
      </div>
    );
  }

  const allCardData = [
    { id: 'hotel_rooms', label: 'Total Rooms', value: stats?.cards?.totalRooms, icon: <CiHome size={28} />, color: 'bg-blue-500' },
    { id: 'hotel_avail', label: 'Available Rooms', value: stats?.cards?.availableRooms, icon: <CiHome size={28} />, color: 'bg-emerald-500' },
    { id: 'rest_tables', label: 'Total Tables', value: stats?.cards?.totalTables, icon: <CiPizza size={28} />, color: 'bg-orange-500' },
    { id: 'common_cust', label: 'Total Customers', value: stats?.cards?.totalCustomers, icon: <CiUser size={28} />, color: 'bg-indigo-500' },
    { id: 'common_staff', label: 'Staff Members', value: role === 'hotel_admin' ? stats?.cards?.hotelStaff : role === 'restaurant_admin' ? stats?.cards?.restaurantStaff : ((stats?.cards?.hotelStaff || 0) + (stats?.cards?.restaurantStaff || 0)), icon: <CiUser size={28} />, color: 'bg-violet-500' },
    { id: 'rest_kot', label: 'Total KOT', value: stats?.cards?.totalKOT, icon: <CiMemoPad size={28} />, color: 'bg-amber-500' },
    { id: 'common_rev', label: "Today's Revenue", value: `₹${role === 'hotel_admin' ? (stats?.cards?.todayHotelRevenue || 0) : role === 'restaurant_admin' ? (stats?.cards?.todayRestaurantRevenue || 0) : ((stats?.cards?.todayHotelRevenue || 0) + (stats?.cards?.todayRestaurantRevenue || 0))}`, icon: <CiWallet size={28} />, color: 'bg-rose-500' },
  ];

  const cardData = allCardData.filter(card => {
    if (role === 'super_admin') return true;
    if (role === 'hotel_admin' && (card.id.startsWith('hotel_') || card.id.startsWith('common_'))) return true;
    if (role === 'restaurant_admin' && (card.id.startsWith('rest_') || card.id.startsWith('common_'))) return true;
    return false;
  });

  const pieData = [
    { name: 'Room Service', value: stats?.cards?.roomServiceKOT || 0 },
    { name: 'Dine-In', value: stats?.cards?.dineInKOT || 0 },
  ];

  return (
    <div className="space-y-6 animate-fade-in-up">
      {/* Stat Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {cardData.map((card, idx) => (
          <div key={idx} className="bg-white p-4 rounded border border-zinc-200 flex items-center gap-3">
            <div className="w-10 h-10 rounded bg-zinc-50 border border-zinc-200 text-zinc-600 flex items-center justify-center shrink-0">
              {card.icon}
            </div>
            <div className="min-w-0">
              <p className="text-[10px] font-bold text-zinc-400 uppercase tracking-wider truncate">{card.label}</p>
              <h3 className="text-lg font-black text-zinc-900 mt-0.5">{card.value || 0}</h3>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Revenue Chart */}
        <div className="bg-white p-5 rounded border border-zinc-200">
          <h3 className="text-sm font-bold text-zinc-800 mb-4 flex items-center gap-1.5">
            <CiWallet size={18} className="text-zinc-600" /> Monthly Revenue
          </h3>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={revenueData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 10}} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 10}} />
                <Tooltip 
                  cursor={{fill: '#f8fafc'}}
                  contentStyle={{borderRadius: '4px', border: '1px solid #e4e4e7', fontSize: '11px'}}
                />
                <Legend iconType="circle" iconSize={8} wrapperStyle={{paddingTop: '10px', fontSize: '11px'}} />
                {(role === 'super_admin' || role === 'hotel_admin') && <Bar dataKey="Hotel" fill="#d97706" barSize={12} />}
                {(role === 'super_admin' || role === 'restaurant_admin') && <Bar dataKey="Restaurant" fill="#3b82f6" barSize={12} />}
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Booking Chart */}
        <div className="bg-white p-5 rounded border border-zinc-200">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-sm font-bold text-zinc-800 flex items-center gap-1.5">
              <CiCalendarDate size={18} className="text-zinc-600" /> Booking Trends
            </h3>
            <div className="flex bg-zinc-100 p-0.5 rounded border border-zinc-200">
              <button 
                onClick={() => setTrendPeriod('monthly')} 
                className={`px-2 py-1 text-[10px] font-bold uppercase tracking-wider rounded ${trendPeriod === 'monthly' ? 'bg-white text-zinc-900 shadow-xs' : 'text-zinc-500 hover:text-zinc-850'}`}
              >
                Monthly
              </button>
              <button 
                onClick={() => setTrendPeriod('weekly')} 
                className={`px-2 py-1 text-[10px] font-bold uppercase tracking-wider rounded ${trendPeriod === 'weekly' ? 'bg-white text-zinc-900 shadow-xs' : 'text-zinc-500 hover:text-zinc-850'}`}
              >
                Weekly
              </button>
            </div>
          </div>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={trendPeriod === 'monthly' ? bookingData : weeklyBookingData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 10}} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 10}} />
                <Tooltip 
                  contentStyle={{borderRadius: '4px', border: '1px solid #e4e4e7', fontSize: '11px'}}
                />
                <Legend iconType="circle" iconSize={8} wrapperStyle={{paddingTop: '10px', fontSize: '11px'}} />
                {(role === 'super_admin' || role === 'hotel_admin') && <Line type="monotone" dataKey="Rooms" stroke="#10b981" strokeWidth={2} dot={{r: 3}} activeDot={{r: 4}} />}
                {(role === 'super_admin' || role === 'restaurant_admin') && <Line type="monotone" dataKey="Tables" stroke="#f59e0b" strokeWidth={2} dot={{r: 3}} activeDot={{r: 4}} />}
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* KOT Distribution */}
        {(role === 'super_admin' || role === 'restaurant_admin') && (
        <div className="bg-white p-5 rounded border border-zinc-200 lg:col-span-1">
          <h3 className="text-sm font-bold text-zinc-800 mb-4">KOT Distribution</h3>
          <div className="h-56 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={pieData}
                  cx="50%"
                  cy="50%"
                  innerRadius={45}
                  outerRadius={65}
                  paddingAngle={4}
                  dataKey="value"
                >
                  {pieData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
                <Legend verticalAlign="bottom" height={24} wrapperStyle={{ fontSize: '11px' }}/>
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
        )}

        {/* Recent Bookings */}
        {(role === 'super_admin' || role === 'hotel_admin') && (
        <div className={`bg-white p-5 rounded-md border border-zinc-200 ${role === 'hotel_admin' ? 'lg:col-span-3' : 'lg:col-span-2'}`}>
          <h3 className="text-sm font-bold text-zinc-800 mb-4">Recent Room Bookings</h3>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse border border-zinc-200">
              <thead className="bg-zinc-50">
                <tr>
                  <th className="px-3 py-2 text-[10px] font-bold uppercase tracking-wider text-zinc-500 border border-zinc-200 whitespace-nowrap">Customer</th>
                  <th className="px-3 py-2 text-[10px] font-bold uppercase tracking-wider text-zinc-500 border border-zinc-200 whitespace-nowrap">Room</th>
                  <th className="px-3 py-2 text-[10px] font-bold uppercase tracking-wider text-zinc-500 border border-zinc-200 whitespace-nowrap">Dates</th>
                  <th className="px-3 py-2 text-[10px] font-bold uppercase tracking-wider text-zinc-500 border border-zinc-200 whitespace-nowrap text-center">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-200">
                {stats?.recentActivities?.latestRoomBookings?.map((booking) => (
                  <tr key={booking._id} className="hover:bg-zinc-50 transition-colors">
                    <td className="px-3 py-1.5 border border-zinc-200 whitespace-nowrap">
                      <p className="text-xs font-bold text-zinc-800">{booking.customerName}</p>
                      <p className="text-[9px] text-zinc-400">{booking.customerEmail}</p>
                    </td>
                    <td className="px-3 py-1.5 text-xs font-bold text-zinc-700 border border-zinc-200 whitespace-nowrap">Room {booking.room?.roomNumber}</td>
                    <td className="px-3 py-1.5 text-xs text-zinc-600 border border-zinc-200 whitespace-nowrap">
                      {new Date(booking.checkInDate).toLocaleDateString()}
                    </td>
                    <td className="px-3 py-1.5 border border-zinc-200 text-center whitespace-nowrap">
                      <span className={`px-1.5 py-0.5 rounded text-[9px] font-bold uppercase tracking-wider ${
                        booking.bookingStatus === 'Confirm' ? 'bg-emerald-50 text-emerald-700 border border-emerald-100' : 'bg-amber-50 text-amber-700 border border-amber-100'
                      }`}>
                        {booking.bookingStatus}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
        )}
      </div>
    </div>
  );
};

export default AdminDashboard;
