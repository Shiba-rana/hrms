import { Routes, Route} from "react-router-dom";
import { lazy, Suspense, useState } from "react";
import Layout from "./components/Layout";
import Home from "./pages/Home";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Gallery from "./pages/Gallery";
import Rooms from "./pages/Rooms";
import PrivacyPolicy from "./pages/PrivacyPolicy";
import Terms from "./pages/Terms";
import Restaurant from "./pages/Restaurant";
import Login from "./pages/Login";
import RoomDetails from "./pages/RoomDetails";
import Booking from "./pages/Booking";
import BookingSuccess from "./pages/BookingSuccess";
import Dashboard from "./pages/Dashboard";
import ScrollToTop from "./components/ScrollToTop";
import ProtectedRoute from "./components/ProtectedRoute";
import LoadingScreen from "./components/LoadingScreen";

// Admin Pages (Lazy Loaded)
const AdminLayout = lazy(() => import("./components/Admin/AdminLayout"));
const AdminDashboard = lazy(() => import("./pages/Admin/AdminDashboard"));
const AdminManagement = lazy(() => import("./pages/Admin/AdminManagement"));
const CustomerManagement = lazy(() => import("./pages/Admin/CustomerManagement"));
const Reports = lazy(() => import("./pages/Admin/Reports"));
const ActivityLogs = lazy(() => import("./pages/Admin/ActivityLogs"));
const StaffManagement = lazy(() => import("./pages/Admin/StaffManagement"));
const StaffPayrollAttendance = lazy(() => import("./pages/Admin/StaffPayrollAttendance"));
const RoomManagement = lazy(() => import("./pages/Admin/RoomManagement"));
const RoomBookingManagement = lazy(() => import("./pages/Admin/RoomBookingManagement"));
const RoomServiceManagement = lazy(() => import("./pages/Admin/RoomServiceManagement"));
const CheckInCheckOutBilling = lazy(() => import("./pages/Admin/CheckInCheckOutBilling"));
const HotelInventory = lazy(() => import("./pages/Admin/HotelInventory"));
const FoodCategoryManagement = lazy(() => import("./pages/Admin/FoodCategoryManagement"));
const FoodItemManagement = lazy(() => import("./pages/Admin/FoodItemManagement"));
const TableCategoryManagement = lazy(() => import("./pages/Admin/TableCategoryManagement"));
const TableManagement = lazy(() => import("./pages/Admin/TableManagement"));
const TableBookingManagement = lazy(() => import("./pages/Admin/TableBookingManagement"));
const KitchenOrderManagement = lazy(() => import("./pages/Admin/KitchenOrderManagement"));
const RestaurantInventory = lazy(() => import("./pages/Admin/RestaurantInventory"));
const RestaurantBilling = lazy(() => import("./pages/Admin/RestaurantBilling"));
const GalleryManagement = lazy(() => import("./pages/Admin/GalleryManagement"));

function App() {
  const [appLoading, setAppLoading] = useState(true);

  return (
    <>
      {appLoading && <LoadingScreen onFinished={() => setAppLoading(false)} />}
      <ScrollToTop />
      <Suspense fallback={
        <div className="flex items-center justify-center min-h-screen bg-zinc-50">
          <div className="animate-spin rounded-full h-10 w-10 border-t-2 border-b-2 border-[#0f7d12]"></div>
        </div>
      }>
        <Routes>
          {/* Public Website - with Navbar & Footer */}
          <Route path="/" element={<Layout />}>
            <Route index element={<Home />} />
            <Route path="about" element={<About />} />
            <Route path="contact" element={<Contact />} />
            <Route path="gallery" element={<Gallery />} />
            <Route path="rooms" element={<Rooms />} />
            <Route path="rooms/:id" element={<RoomDetails />} />
            <Route path="booking" element={<Booking />} />
            <Route path="booking-success" element={<BookingSuccess />} />
            <Route path="restaurant" element={<Restaurant />} />
            <Route path="login" element={<Login />} />
            <Route path="privacy-policy" element={<PrivacyPolicy />} />
            <Route path="terms-and-conditions" element={<Terms />} />
            
            {/* Protected Customer Routes */}
            <Route element={<ProtectedRoute allowedRoles={["customer"]} />}>
              <Route path="dashboard" element={<Dashboard />} />
            </Route>

            {/* Redirect aliases for booking buttons */}
            <Route path="bookRoom" element={<Booking />} />
            <Route path="bookTable" element={<Restaurant />} />
          </Route>

          {/* Super Admin & Admin Routes */}
          <Route path="/admin" element={<ProtectedRoute allowedRoles={["super_admin", "hotel_admin", "restaurant_admin"]} />}>
            <Route element={<AdminLayout />}>
              <Route path="dashboard" element={<AdminDashboard />} />
              <Route path="admins" element={<AdminManagement />} />
              <Route path="customers" element={<CustomerManagement />} />
              <Route path="staff" element={<StaffManagement />} />
              <Route path="staff-payroll" element={<StaffPayrollAttendance />} />
              <Route path="rooms" element={<RoomManagement />} />
              <Route path="room-bookings" element={<RoomBookingManagement />} />
              <Route path="room-service" element={<RoomServiceManagement />} />
              <Route path="billing" element={<CheckInCheckOutBilling />} />
              <Route path="inventory" element={<HotelInventory />} />
              <Route path="reports" element={<Reports />} />
              <Route path="logs" element={<ActivityLogs />} />
              <Route path="food-categories" element={<FoodCategoryManagement />} />
              <Route path="food-items" element={<FoodItemManagement />} />
              <Route path="table-categories" element={<TableCategoryManagement />} />
              <Route path="tables" element={<TableManagement />} />
              <Route path="table-bookings" element={<TableBookingManagement />} />
              <Route path="kitchen-orders" element={<KitchenOrderManagement />} />
              <Route path="restaurant-inventory" element={<RestaurantInventory />} />
              <Route path="restaurant-billing" element={<RestaurantBilling />} />
              <Route path="gallery" element={<GalleryManagement />} />
            </Route>
          </Route>
        </Routes>
      </Suspense>
    </>
  )
}

export default App
