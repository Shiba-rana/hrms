import { useState } from 'react';
import { 
  CiViewBoard, 
  CiFilter, 
  CiFileOn, 
  CiExport,
  CiShop,
  CiPizza,
  CiUser,
  CiWallet
} from 'react-icons/ci';

import { useAuth } from '../../context/AuthContext';

const Reports = () => {
  const { user } = useAuth();
  const role = user?.role;
  const [activeTab, setActiveTab] = useState(role === 'restaurant_admin' ? 'restaurant' : 'hotel');
  const [dateRange, setDateRange] = useState({ from: '', to: '' });

  const allTabs = [
    { id: 'hotel', label: 'Hotel Reports', icon: <CiShop size={22} /> },
    { id: 'restaurant', label: 'Restaurant Reports', icon: <CiPizza size={22} /> },
    { id: 'staff', label: 'Staff Reports', icon: <CiUser size={22} /> },
    { id: 'payments', label: 'Payment Reports', icon: <CiWallet size={22} /> },
  ];

  const tabs = allTabs.filter(tab => {
    if (role === 'super_admin') return true;
    if (role === 'hotel_admin' && (tab.id === 'hotel' || tab.id === 'staff' || tab.id === 'payments')) return true;
    if (role === 'restaurant_admin' && (tab.id === 'restaurant' || tab.id === 'staff' || tab.id === 'payments')) return true;
    return false;
  });

  const reportTypes = {
    hotel: [
      'Room Booking Report', 
      'Check-in Report', 
      'Check-out Report', 
      'Room Occupancy Report', 
      'Room Revenue Report', 
      'Staff Report', 
      'Room Service Report'
    ],
    restaurant: ['Food Inquiry Report', 'Table Booking Report', 'Kitchen Report', 'Delivery Report', 'Inventory Report', 'Top Selling Food Report', 'Revenue Report'],
    staff: ['Staff Attendance Report', 'Staff Duty Report', 'Staff Performance Report', 'Staff Salary Report', 'Staff Leave Report'],
    payments: ['Daily Revenue', 'Monthly Revenue', 'Yearly Revenue', 'Tax Report'],
  };

  const handleExport = (reportName) => {
    alert(`Exporting ${reportName} as PDF/Excel... Generated successfully.`);
  };

  return (
    <div className="space-y-8 animate-fade-in-up">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-2xl sm:text-3xl font-black text-zinc-900">Intelligence <span className="text-amber-600">& Reports</span></h2>
          <p className="text-zinc-500 font-medium text-sm sm:text-base">Generate and export detailed business performance reports.</p>
        </div>
        <button onClick={() => handleExport("All Business Reports")} className="flex items-center gap-2 bg-zinc-900 text-white px-5 sm:px-6 py-3 rounded font-bold active:scale-95 transition-all text-sm sm:text-base w-full sm:w-auto justify-center">
          <CiExport size={24} />
          Export All (PDF/Excel)
        </button>
      </div>

      {/* Filters Bar */}
      <div className="bg-white p-6 rounded-[32px] shadow-sm border border-zinc-100 flex flex-wrap items-end gap-4">
        <div className="space-y-2 w-full sm:w-auto flex-1">
          <label className="text-[10px] font-black uppercase tracking-widest text-zinc-400">From Date</label>
          <input 
            type="date" 
            value={dateRange.from}
            onChange={e => setDateRange(prev => ({ ...prev, from: e.target.value }))}
            className="w-full px-4 py-3 bg-zinc-50 border border-zinc-200 rounded focus:outline-none font-bold text-xs"
          />
        </div>
        <div className="space-y-2 w-full sm:w-auto flex-1">
          <label className="text-[10px] font-black uppercase tracking-widest text-zinc-400">To Date</label>
          <input 
            type="date" 
            value={dateRange.to}
            onChange={e => setDateRange(prev => ({ ...prev, to: e.target.value }))}
            className="w-full px-4 py-3 bg-zinc-50 border border-zinc-200 rounded focus:outline-none font-bold text-xs"
          />
        </div>
        <div className="space-y-2 w-full sm:w-auto flex-1">
          <label className="text-[10px] font-black uppercase tracking-widest text-zinc-400">Room Type</label>
          <select className="w-full px-4 py-3 bg-zinc-50 border border-zinc-200 rounded font-bold text-xs">
            <option>All Room Types</option>
            <option>Single</option>
            <option>Double</option>
            <option>King</option>
          </select>
        </div>
        <div className="space-y-2 w-full sm:w-auto flex-1">
          <label className="text-[10px] font-black uppercase tracking-widest text-zinc-400">Booking Status</label>
          <select className="w-full px-4 py-3 bg-zinc-50 border border-zinc-200 rounded font-bold text-xs">
            <option>All Statuses</option>
            <option>Confirm</option>
            <option>Pending</option>
            <option>Cancelled</option>
          </select>
        </div>
        <div className="space-y-2 w-full sm:w-auto flex-1">
          <label className="text-[10px] font-black uppercase tracking-widest text-zinc-400">Payment Status</label>
          <select className="w-full px-4 py-3 bg-zinc-50 border border-zinc-200 rounded font-bold text-xs">
            <option>All Statuses</option>
            <option>Paid</option>
            <option>Pending</option>
          </select>
        </div>
        <button onClick={() => alert("Filters applied.")} className="bg-amber-600 text-white h-[44px] px-6 rounded font-bold flex items-center justify-center gap-2 hover:bg-amber-700 transition-colors text-xs sm:text-sm">
          <CiFilter size={20} /> Apply
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Tabs Sidebar */}
        <aside className="lg:col-span-3 space-y-3 flex flex-wrap lg:flex-col gap-2 lg:gap-0">
          {tabs.map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex-1 sm:flex-initial flex items-center justify-center lg:justify-start gap-2 sm:gap-4 px-4 sm:px-6 py-3.5 sm:py-4 rounded font-bold transition-all text-xs sm:text-sm whitespace-nowrap ${
                activeTab === tab.id
                  ? "bg-zinc-900 text-white shadow-xl shadow-zinc-200"
                  : "bg-white text-zinc-500 hover:bg-zinc-100 border border-zinc-100"
              }`}
            >
              <span className="shrink-0">{tab.icon}</span>
              <span>{tab.label}</span>
            </button>
          ))}
        </aside>

        {/* Report List Content */}
        <main className="lg:col-span-9 bg-white rounded-[32px] sm:rounded-[40px] p-6 sm:p-8 shadow-sm border border-zinc-100">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {reportTypes[activeTab].map((report, idx) => (
              <div key={idx} className="p-5 sm:p-6 bg-zinc-50 rounded border border-zinc-100 flex items-center justify-between group hover:border-amber-500 hover:bg-amber-50/30 transition-all cursor-pointer">
                <div className="flex items-center gap-3 sm:gap-4">
                  <div className="w-10 h-10 sm:w-12 sm:h-12 rounded bg-white border border-zinc-200 flex items-center justify-center text-zinc-400 group-hover:text-amber-600 group-hover:border-amber-200 transition-all shrink-0">
                    <CiFileOn size={24} />
                  </div>
                  <div>
                    <h4 className="font-bold text-zinc-900 text-sm sm:text-base">{report}</h4>
                    <p className="text-[9px] sm:text-[10px] text-zinc-400 font-medium uppercase tracking-widest">Available in PDF/XLSX</p>
                  </div>
                </div>
                <button className="p-2 text-zinc-400 hover:text-amber-600 transition-colors shrink-0">
                  <CiExport size={24} />
                </button>
              </div>
            ))}
          </div>

          <div className="mt-12 p-6 sm:p-8 bg-zinc-900 rounded-[28px] sm:rounded-[32px] text-white flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
            <div className="flex items-center gap-4 sm:gap-6">
              <div className="w-12 h-12 sm:w-16 sm:h-16 rounded sm:rounded bg-amber-600/20 flex items-center justify-center text-amber-500 shrink-0">
                <CiViewBoard size={32} />
              </div>
              <div>
                <h4 className="text-lg sm:text-xl font-black">Generate Custom Audit</h4>
                <p className="text-zinc-400 text-xs sm:text-sm">Need a specific report? Choose custom fields and parameters.</p>
              </div>
            </div>
            <button className="bg-amber-600 hover:bg-amber-700 text-white px-6 sm:px-8 py-3.5 sm:py-4 rounded font-bold active:scale-95 transition-all text-sm sm:text-base w-full sm:w-auto text-center shrink-0">
              Configure Report
            </button>
          </div>
        </main>
      </div>
    </div>
  );
};

export default Reports;
