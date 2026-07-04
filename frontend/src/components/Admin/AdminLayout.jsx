import { useState } from 'react';
import { Link, useNavigate, Outlet, useLocation } from 'react-router-dom';
import { 
  CiGrid41, 
  CiUser, 
  CiSettings, 
  CiLogout, 
  CiBoxList, 
  CiViewBoard, 
  CiMemoPad,
  CiMenuBurger,
  CiCirclePlus,
  CiHome,
  CiCalendarDate,
  CiClock2,
  CiBank,
  CiShoppingTag,
  CiPizza,
  CiImageOn
} from 'react-icons/ci';
import { useAuth } from '../../context/AuthContext';

const AdminLayout = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false); // default closed on mobile
  const [openSections, setOpenSections] = useState({
    system: true,
    hotel: true,
    restaurant: false, // Collapse restaurant by default to save space on small screens
    staff: true,
  });
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = async () => {
    await logout();
    navigate('/login');
  };

  const toggleSection = (sectionId) => {
    setOpenSections(prev => ({
      ...prev,
      [sectionId]: !prev[sectionId]
    }));
  };

  const hotelModules = [
    { name: 'Room Management', path: '/admin/rooms', icon: <CiHome size={20} /> },
    { name: 'Room Bookings', path: '/admin/room-bookings', icon: <CiCalendarDate size={20} /> },
    { name: 'Room Service', path: '/admin/room-service', icon: <CiClock2 size={20} /> },
    { name: 'Front Desk & Billing', path: '/admin/billing', icon: <CiBank size={20} /> },
    { name: 'Hotel Inventory', path: '/admin/inventory', icon: <CiShoppingTag size={20} /> },
  ];

  const restaurantModules = [
    { name: 'Food Categories', path: '/admin/food-categories', icon: <CiBoxList size={20} /> },
    { name: 'Food Items', path: '/admin/food-items', icon: <CiPizza size={20} /> },
    { name: 'Table Categories', path: '/admin/table-categories', icon: <CiGrid41 size={20} /> },
    { name: 'Table Management', path: '/admin/tables', icon: <CiGrid41 size={20} /> },
    { name: 'Table Bookings', path: '/admin/table-bookings', icon: <CiCalendarDate size={20} /> },
    { name: 'Kitchen Orders (KOT)', path: '/admin/kitchen-orders', icon: <CiMemoPad size={20} /> },
    { name: 'Restaurant Inventory', path: '/admin/restaurant-inventory', icon: <CiShoppingTag size={20} /> },
    { name: 'Restaurant Billing', path: '/admin/restaurant-billing', icon: <CiBank size={20} /> },
  ];

  const commonModules = [
    { name: 'Staff Management', path: '/admin/staff', icon: <CiUser size={20} /> },
    { name: 'Staff Payroll', path: '/admin/staff-payroll', icon: <CiMemoPad size={20} /> },
    { name: 'Reports', path: '/admin/reports', icon: <CiViewBoard size={20} /> },
    { name: 'Gallery Management', path: '/admin/gallery', icon: <CiImageOn size={20} /> },
  ];

  const sections = [
    {
      id: 'general',
      name: 'General',
      collapsible: false,
      items: [
        { name: 'Dashboard', path: '/admin/dashboard', icon: <CiGrid41 size={20} /> }
      ]
    },
    ...(user?.role === 'super_admin' ? [
      {
        id: 'system',
        name: 'System Control',
        collapsible: true,
        items: [
          { name: 'Admin Management', path: '/admin/admins', icon: <CiSettings size={20} /> },
          { name: 'Customer Management', path: '/admin/customers', icon: <CiUser size={20} /> },
          { name: 'Activity Logs', path: '/admin/logs', icon: <CiBoxList size={20} /> }
        ]
      }
    ] : []),
    ...(user?.role === 'super_admin' || user?.role === 'hotel_admin' ? [
      {
        id: 'hotel',
        name: 'Hotel Management',
        collapsible: true,
        items: hotelModules
      }
    ] : []),
    ...(user?.role === 'super_admin' || user?.role === 'restaurant_admin' ? [
      {
        id: 'restaurant',
        name: 'Restaurant Management',
        collapsible: true,
        items: restaurantModules
      }
    ] : []),
    ...(user?.role === 'super_admin' || user?.role === 'hotel_admin' || user?.role === 'restaurant_admin' ? [
      {
        id: 'staff',
        name: 'Staff & Operations',
        collapsible: true,
        items: commonModules
      }
    ] : [])
  ];

  const menuItems = sections.flatMap(s => s.items);

  return (
    <div className="flex min-h-screen bg-zinc-50 font-geist text-xs md:text-sm relative overflow-x-hidden">
      {/* Mobile Overlay */}
      {isSidebarOpen && (
        <div 
          onClick={() => setIsSidebarOpen(false)}
          className="fixed inset-0 bg-black/50 z-40 md:hidden backdrop-blur-xs transition-opacity"
        />
      )}

      {/* Sidebar */}
      <aside 
        className={`${
          isSidebarOpen ? 'translate-x-0' : '-translate-x-full'
        } md:translate-x-0 w-69 bg-zinc-900 text-white transition-all duration-300 flex flex-col fixed inset-y-0 left-0 z-50 md:z-40 shadow-2xl md:shadow-none shrink-0`}
      >
        <div className="h-16 flex items-center justify-between px-6 border-b border-zinc-800">
          <Link to="/admin/dashboard" className="font-semibold text-base md:text-lg tracking-tighter">
            HMS<span className="text-amber-500">ADMIN</span>
          </Link>
          <button 
            onClick={() => setIsSidebarOpen(false)}
            className="p-2 hover:bg-zinc-800 rounded transition-colors md:hidden text-zinc-400"
          >
            <CiCirclePlus size={24} className="rotate-45" />
          </button>
        </div>

        <nav className="flex-1 py-4 space-y-4 px-4 overflow-y-auto scrollbar-none">
          {sections.map((section) => (
            <div key={section.id} className="space-y-1.5">
              {section.collapsible ? (
                <button
                  onClick={() => toggleSection(section.id)}
                  className="w-full flex items-center justify-between px-3 py-1.5 text-[10px] font-bold text-zinc-500 uppercase tracking-widest hover:text-zinc-300 transition-colors"
                >
                  <span>{section.name}</span>
                  <svg
                    className={`w-2.5 h-2.5 transform transition-transform duration-200 ${openSections[section.id] ? 'rotate-180' : ''}`}
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M19 9l-7 7-7-7" />
                  </svg>
                </button>
              ) : (
                <div className="px-3 py-1.5 text-[10px] font-bold text-zinc-500 uppercase tracking-widest">
                  {section.name}
                </div>
              )}

              {(!section.collapsible || openSections[section.id]) && (
                <div className="space-y-1">
                  {section.items.map((item) => (
                    <Link
                      key={item.path}
                      to={item.path}
                      onClick={() => setIsSidebarOpen(false)}
                      className={`flex items-center gap-3 px-3 py-2.5 rounded font-medium text-sm transition-all ${
                        location.pathname === item.path
                          ? 'bg-amber-600 text-white shadow-sm shadow-amber-900/20'
                          : 'text-zinc-400 hover:bg-zinc-800 hover:text-white'
                      }`}
                    >
                      <span className="shrink-0">{item.icon}</span>
                      <span className="whitespace-nowrap truncate">{item.name}</span>
                    </Link>
                  ))}
                </div>
              )}
            </div>
          ))}
        </nav>

        <div className="p-4 border-t border-zinc-800">
          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-3 px-4 py-3 rounded font-medium text-sm text-rose-400 hover:bg-rose-500/10 transition-all"
          >
            <CiLogout size={20} className="shrink-0" />
            <span>Logout</span>
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 transition-all duration-300 md:ml-64 min-w-0 flex flex-col">
        {/* Header */}
        <header className="h-16 bg-white border-b border-zinc-200 flex items-center justify-between px-4 sm:px-8 sticky top-0 z-30 shadow-xs">
          <div className="flex items-center gap-3">
            <button 
              onClick={() => setIsSidebarOpen(true)}
              className="p-1.5 hover:bg-zinc-100 rounded text-zinc-800 transition-colors md:hidden"
            >
              <CiMenuBurger size={22} />
            </button>
            <h2 className="text-sm sm:text-base font-semibold text-zinc-900 truncate max-w-[150px] sm:max-w-none">
              {menuItems.find(i => i.path === location.pathname)?.name || 'Admin Panel'}
            </h2>
          </div>
          <div className="flex items-center gap-3 sm:gap-4 shrink-0">
            <div className="text-right">
              <p className="text-xs font-medium text-zinc-900 truncate max-w-[100px] sm:max-w-[180px]">{user?.fullName}</p>
              <p className="text-[9px] font-bold text-amber-600 uppercase tracking-widest">{user?.role?.replace('_', ' ')}</p>
            </div>
            <div className="w-8 h-8 sm:w-10 sm:h-10 rounded bg-zinc-100 border border-zinc-200 flex items-center justify-center text-zinc-400 shrink-0">
              <CiUser size={20} className="sm:w-6 sm:h-6" />
            </div>
          </div>
        </header>

        <div className="p-4 sm:p-6 md:p-8 max-w-7xl mx-auto w-full overflow-x-hidden">
          <Outlet />
        </div>
      </main>
    </div>
  );
};

export default AdminLayout;
