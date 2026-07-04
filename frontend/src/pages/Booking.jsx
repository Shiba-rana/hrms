import { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import {
  CiCalendarDate,
  CiUser,
  CiMail,
  CiPhone,
  CiMemoPad,
  CiCircleCheck,
  CiTimer,
  CiWallet,
} from "react-icons/ci";
import about_img from "../assets/about/about_img.avif";
import room1 from "../assets/about/about1.avif";
import room2 from "../assets/about/photo1.avif";
import room3 from "../assets/about/photo2.avif";
import { useAuth } from "../context/AuthContext";
import API from "../utils/api";

const Booking = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { user } = useAuth();

  // Extract roomId from state or query parameters
  const queryParams = new URLSearchParams(location.search);
  const targetRoomId = location.state?.roomId || queryParams.get("roomId");

  const roomImages = [room1, room2, room3];
  const getRoomImageUrl = (room) => {
    if (!room) return room1;
    if (room.images && room.images.length > 0) {
      const imgPath = room.images[0];
      if (imgPath.startsWith("http")) return imgPath;
      const serverUrl = import.meta.env.VITE_API_URL ? import.meta.env.VITE_API_URL.replace('/api', '') : 'http://localhost:3005';
      return `${serverUrl}/${imgPath.replace(/\\/g, '/').replace(/^src\//, '')}`;
    }
    const roomNum = room.roomNumber ? parseInt(room.roomNumber) : 0;
    return roomImages[roomNum % roomImages.length];
  };

  const [formData, setFormData] = useState({
    checkIn: "",
    checkOut: "",
    guests: "1",
    room: "",
    roomType: "Luxury Presidential Suite",
    name: "",
    email: "",
    phone: "",
    requests: "",
  });

  const [availableRooms, setAvailableRooms] = useState([]);
  const [selectedRoom, setSelectedRoom] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [statusMsg, setStatusMsg] = useState(null);

  useEffect(() => {
    if (user) {
      const timer = setTimeout(() => {
        setFormData((prev) => ({
          ...prev,
          name: user.fullName || prev.name,
          email: user.email || prev.email,
          phone: user.phoneNumber || prev.phone,
        }));
      }, 0);
      return () => clearTimeout(timer);
    }
  }, [user]);

  useEffect(() => {
    const fetchRooms = async () => {
      try {
        const res = await API.get("/hotel/rooms?status=Available");
        if (res.data.success && res.data.data?.rooms?.length > 0) {
          const rooms = res.data.data.rooms;
          setAvailableRooms(rooms);
          
          // Pre-select room matching targetRoomId, otherwise default to first available
          const initialRoom = targetRoomId
            ? (rooms.find(r => r._id === targetRoomId) || rooms[0])
            : rooms[0];
            
          setSelectedRoom(initialRoom);
          setFormData((prev) => ({
            ...prev,
            room: initialRoom._id,
            roomType: initialRoom.roomType,
          }));
        }
      } catch (err) {
        console.error("Error fetching rooms for booking:", err);
      }
    };
    fetchRooms();
  }, [targetRoomId]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!user) {
      setStatusMsg({ type: "error", text: "Please log in to complete your reservation." });
      return;
    }
    setIsSubmitting(true);
    setStatusMsg(null);

    try {
      const targetRoomId = formData.room || availableRooms[0]?._id;
      if (!targetRoomId) {
        setStatusMsg({ type: "error", text: "No available room selected." });
        setIsSubmitting(false);
        return;
      }

      const response = await API.post("/hotel/room-bookings", {
        customerName: formData.name,
        mobileNumber: formData.phone,
        email: formData.email,
        room: targetRoomId,
        checkInDate: formData.checkIn,
        checkOutDate: formData.checkOut,
        numberOfGuests: parseInt(formData.guests),
        numberOfAdults: parseInt(formData.guests),
        numberOfChildren: 0,
        totalAmount: selectedRoom ? selectedRoom.price + 3200 : 39200,
        idProofType: "Aadhaar",
        idProofNumber: "123456789012",
        specialRequest: formData.requests,
      });

      if (response.data.success) {
        setStatusMsg({ type: "success", text: "Room reservation confirmed successfully!" });
        setTimeout(() => {
          navigate("/booking-success");
        }, 1500);
      } else {
        setStatusMsg({ type: "error", text: response.data.message || "Booking failed." });
      }
    } catch (error) {
      console.error("Room booking error:", error);
      setStatusMsg({
        type: "error",
        text: error.response?.data?.message || "An unexpected error occurred. Please verify your details.",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="bg-zinc-50 min-h-screen font-geist">
      {/* Hero Section */}
      <section className="relative h-[35vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src={about_img}
            alt="Booking Hero"
            className="w-full h-full object-cover brightness-[0.7]"
          />
          <div className="absolute inset-0 bg-linear-to-b from-black/60 via-transparent to-black/80"></div>
        </div>

        <div className="relative z-10 text-center px-4">
          <span className="text-amber-400 font-semibold tracking-[0.3em] uppercase text-sm mb-4 block animate-fade-in">
            Reservation
          </span>
          <h1 className="text-4xl md:text-6xl font-serif italic text-white mb-6">
            Book Your Sanctuary
          </h1>
          <div className="w-20 h-1.5 bg-amber-500 mx-auto rounded-full"></div>
        </div>
      </section>

      {/* Booking Content */}
      <section className="py-16 px-4 md:px-8 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Left Column: Booking Form */}
          <div className="lg:col-span-8">
            <div className="bg-white p-8 md:p-12 rounded-[40px] shadow-md border border-zinc-100">
              <h2 className="text-3xl font-bold text-gray-900 mb-8">
                Personal <span className="text-amber-600">Details</span>
              </h2>

              {statusMsg && (
                <div
                  className={`p-4 rounded-2xl mb-8 text-sm font-semibold flex items-center gap-3 ${
                    statusMsg.type === "success"
                      ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
                      : "bg-rose-50 text-rose-700 border border-rose-200"
                  }`}
                >
                  {statusMsg.text}
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-8">
                {/* Dates & Guests Row */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div className="space-y-2">
                    <label className="flex items-center gap-2 text-sm font-bold text-gray-600 ml-1">
                      <CiCalendarDate className="text-amber-600" size={20} />
                      Check-In
                    </label>
                    <input
                      type="date"
                      name="checkIn"
                      value={formData.checkIn}
                      onChange={handleChange}
                      required
                      className="w-full px-5 py-4 rounded-2xl border border-zinc-100 bg-zinc-50 focus:bg-white focus:border-amber-500 focus:ring-4 focus:ring-amber-500/10 outline-none transition-all font-medium"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="flex items-center gap-2 text-sm font-bold text-gray-600 ml-1">
                      <CiCalendarDate className="text-amber-600" size={20} />
                      Check-Out
                    </label>
                    <input
                      type="date"
                      name="checkOut"
                      value={formData.checkOut}
                      onChange={handleChange}
                      required
                      className="w-full px-5 py-4 rounded-2xl border border-zinc-100 bg-zinc-50 focus:bg-white focus:border-amber-500 focus:ring-4 focus:ring-amber-500/10 outline-none transition-all font-medium"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="flex items-center gap-2 text-sm font-bold text-gray-600 ml-1">
                      <CiUser className="text-amber-600" size={20} />
                      Guests
                    </label>
                    <select
                      name="guests"
                      value={formData.guests}
                      onChange={handleChange}
                      className="w-full px-5 py-4 rounded-2xl border border-zinc-100 bg-zinc-50 focus:bg-white focus:border-amber-500 focus:ring-4 focus:ring-amber-500/10 outline-none transition-all font-medium appearance-none"
                    >
                      <option value="1">1 Guest</option>
                      <option value="2">2 Guests</option>
                      <option value="3">3 Guests</option>
                      <option value="4">4 Guests</option>
                      <option value="5+">5+ Guests</option>
                    </select>
                  </div>
                </div>

                {/* Personal Info Row */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="flex items-center gap-2 text-sm font-bold text-gray-600 ml-1">
                      <CiUser className="text-amber-600" size={20} />
                      Full Name
                    </label>
                    <input
                      type="text"
                      name="name"
                      placeholder="John Doe"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      className="w-full px-5 py-4 rounded-2xl border border-zinc-100 bg-zinc-50 focus:bg-white focus:border-amber-500 focus:ring-4 focus:ring-amber-500/10 outline-none transition-all font-medium"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="flex items-center gap-2 text-sm font-bold text-gray-600 ml-1">
                      <CiMail className="text-amber-600" size={20} />
                      Email Address
                    </label>
                    <input
                      type="email"
                      name="email"
                      placeholder="john@example.com"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className="w-full px-5 py-4 rounded-2xl border border-zinc-100 bg-zinc-50 focus:bg-white focus:border-amber-500 focus:ring-4 focus:ring-amber-500/10 outline-none transition-all font-medium"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="flex items-center gap-2 text-sm font-bold text-gray-600 ml-1">
                      <CiPhone className="text-amber-600" size={20} />
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      placeholder="Enter 10 digit number"
                      value={formData.phone}
                      onChange={handleChange}
                      required
                      minLength={10}
                      maxLength={10}
                      pattern="[0-9]{10}"
                      title="Please enter a valid 10-digit mobile number"
                      onInput={(e) => (e.target.value = e.target.value.replace(/[^0-9]/g, ''))}
                      className="w-full px-5 py-4 rounded-2xl border border-zinc-100 bg-zinc-50 focus:bg-white focus:border-amber-500 focus:ring-4 focus:ring-amber-500/10 outline-none transition-all font-medium"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="flex items-center gap-2 text-sm font-bold text-gray-600 ml-1">
                      <CiMemoPad className="text-amber-600" size={20} />
                      Room Selection
                    </label>
                    <select
                      name="room"
                      value={formData.room}
                      onChange={(e) => {
                        const rId = e.target.value;
                        const rObj = availableRooms.find(r => r._id === rId);
                        setSelectedRoom(rObj);
                        setFormData({ ...formData, room: rId, roomType: rObj?.roomType || formData.roomType });
                      }}
                      className="w-full px-5 py-4 rounded-2xl border border-zinc-100 bg-zinc-50 focus:bg-white focus:border-amber-500 focus:ring-4 focus:ring-amber-500/10 outline-none transition-all font-medium appearance-none"
                    >
                      {availableRooms.length > 0 ? (
                        availableRooms.map((r) => (
                          <option key={r._id} value={r._id}>
                            Room {r.roomNumber} ({r.roomType}) - ₹{r.price.toLocaleString("en-IN")}
                          </option>
                        ))
                      ) : (
                        <option value="Luxury Presidential Suite">Luxury Presidential Suite</option>
                      )}
                    </select>
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="flex items-center gap-2 text-sm font-bold text-gray-600 ml-1">
                    <CiMemoPad className="text-amber-600" size={20} />
                    Special Requests
                  </label>
                  <textarea
                    name="requests"
                    rows="4"
                    placeholder="Tell us about any specific requirements or preferences..."
                    value={formData.requests}
                    onChange={handleChange}
                    className="w-full px-5 py-4 rounded-2xl border border-zinc-100 bg-zinc-50 focus:bg-white focus:border-amber-500 focus:ring-4 focus:ring-amber-500/10 outline-none transition-all font-medium resize-none"
                  ></textarea>
                </div>

                <div className="flex items-start gap-3 p-4 bg-amber-50 rounded-2xl border border-amber-100">
                  <CiCircleCheck
                    className="text-amber-600 mt-1 shrink-0"
                    size={24}
                  />
                  <p className="text-sm text-amber-900 leading-relaxed">
                    By clicking "Complete Reservation", you agree to our terms
                    of service and cancellation policy. Your booking is subject
                    to availability and confirmation.
                  </p>
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-5 bg-amber-600 text-white font-bold rounded-2xl hover:bg-amber-700 text-xl disabled:opacity-70 disabled:cursor-not-allowed"
                >
                  {isSubmitting ? "Confirming Reservation..." : "Complete Reservation"}
                </button>
              </form>
            </div>
          </div>

          {/* Right Column: Summary Card */}
          <div className="lg:col-span-4">
            <div className="sticky top-32 space-y-8">
              <div className="bg-white rounded-[40px] shadow-md border border-zinc-100 overflow-hidden">
                <div className="h-48 overflow-hidden">
                  <img
                    src={getRoomImageUrl(selectedRoom)}
                    alt="Selected Room"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-8">
                  <span className="text-amber-600 font-black uppercase tracking-[0.2em] text-[10px] mb-2 block">
                    Your Selection
                  </span>
                  <h3 className="text-2xl font-bold text-gray-900 mb-4">
                    {selectedRoom ? `Room ${selectedRoom.roomNumber} - ${selectedRoom.roomType}` : formData.roomType}
                  </h3>

                  <div className="space-y-4 pt-4 border-t border-zinc-50">
                    <div className="flex justify-between items-center text-sm font-medium">
                      <span className="text-gray-500">Base Price</span>
                      <span className="text-gray-900">₹{selectedRoom ? selectedRoom.price.toLocaleString("en-IN") : "36,000"} / night</span>
                    </div>
                    <div className="flex justify-between items-center text-sm font-medium">
                      <span className="text-gray-500">Service Fee</span>
                      <span className="text-gray-900">₹2,000</span>
                    </div>
                    <div className="flex justify-between items-center text-sm font-medium">
                      <span className="text-gray-500">Taxes</span>
                      <span className="text-gray-900">₹1,200</span>
                    </div>
                  </div>

                  <div className="mt-8 pt-6 border-t-2 border-dashed border-zinc-100 flex justify-between items-center">
                    <span className="text-lg font-bold text-gray-900">
                      Total Est.
                    </span>
                    <span className="text-3xl font-black text-amber-600">
                      ₹{selectedRoom ? (selectedRoom.price + 3200).toLocaleString("en-IN") : "39,200"}
                    </span>
                  </div>
                </div>
              </div>

              <div className="bg-zinc-900 p-8 rounded-[40px] text-white space-y-6">
                <h4 className="text-xl font-bold">Booking Perks</h4>
                <div className="space-y-4">
                  <div className="flex items-center gap-4">
                    <div className="p-2 bg-zinc-800 rounded-lg text-amber-500">
                      <CiTimer size={20} />
                    </div>
                    <span className="text-sm font-medium text-zinc-300">
                      Flexible Check-in
                    </span>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="p-2 bg-zinc-800 rounded-lg text-amber-500">
                      <CiWallet size={20} />
                    </div>
                    <span className="text-sm font-medium text-zinc-300">
                      No Prepayment Needed
                    </span>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="p-2 bg-zinc-800 rounded-lg text-amber-500">
                      <CiCircleCheck size={20} />
                    </div>
                    <span className="text-sm font-medium text-zinc-300">
                      Free Cancellation
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Booking;
