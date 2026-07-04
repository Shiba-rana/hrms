import { useState } from "react";
import {
  CiCalendarDate,
  CiUser,
  CiMail,
  CiPhone,
  CiTimer,
  CiCircleCheck,
  CiBurger,
  CiViewBoard,
} from "react-icons/ci";
import about_img from "../assets/about/about_img.avif";
import API from "../utils/api";

const Restaurant = () => {
  const [formData, setFormData] = useState({
    name: "",
    mobile: "",
    email: "",
    date: "",
    time: "",
    guests: "2",
    request: "",
  });

  const [bookingDetails, setBookingDetails] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [statusMsg, setStatusMsg] = useState(null);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setStatusMsg(null);

    try {
      const response = await API.post("/restaurant/table-bookings", {
        customerName: formData.name,
        mobileNumber: formData.mobile,
        email: formData.email,
        bookingDate: formData.date,
        bookingTime: formData.time,
        numberOfGuests: parseInt(formData.guests),
        specialRequest: formData.request,
      });

      if (response.data.success) {
        const data = response.data.data;
        setStatusMsg({ type: "success", text: "Table reservation submitted successfully!" });
        setBookingDetails({
          ...formData,
          bookingId: data.bookingId || "TBL-" + Math.floor(Math.random() * 9000 + 1000),
          tableNumber: data.table ? data.table.tableNumber : "Assigned at venue",
          tableType: parseInt(formData.guests) > 4 ? "Large Family Table" : "Luxury Couple Table",
          status: data.bookingStatus === "confirm" ? "Confirmed" : "Pending Approval",
        });
        setFormData({
          name: "",
          mobile: "",
          email: "",
          date: "",
          time: "",
          guests: "2",
          request: "",
        });
      } else {
        setStatusMsg({ type: "error", text: response.data.message || "Reservation failed. Please try again." });
      }
    } catch (error) {
      console.error("Table reservation error:", error);
      setStatusMsg({
        type: "error",
        text: error.response?.data?.message || "An unexpected error occurred. Please try again.",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="bg-zinc-50 min-h-screen font-geist">
      {/* Hero Section */}
      <section className="relative h-[40vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src={about_img}
            alt="About Hero"
            className="w-full h-full object-cover brightness-[0.8]"
          />
          <div className="absolute inset-0 bg-linear-to-b from-black/60 via-transparent to-black/80"></div>
        </div>

        <div className="relative z-10 text-center px-4">
          <span className="text-[#0f7d12] font-semibold tracking-[0.3em] uppercase text-sm mb-4 block animate-fade-in">
            Culinary Excellence
          </span>
          <h1 className="text-4xl md:text-6xl italic text-white mb-6">
            Reserve Your Table
          </h1>
          <div className="w-24 h-1.5 bg-[#0f7d12] mx-auto rounded-full"></div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Booking Form */}
          <div className="lg:col-span-7">
            <div className="bg-white p-8 md:p-12 rounded-[40px] shadow-xl shadow-amber-900/5 border border-zinc-100">
              <div className="flex items-center gap-4 mb-10">
                <div className="p-3 bg-[#0f7d12] rounded-2xl text-white">
                  <CiBurger size={32} />
                </div>
                <div>
                  <h2 className="text-3xl font-bold text-gray-900">
                    Table Reservation
                  </h2>
                  <p className="text-gray-500 text-sm">
                    Secure your spot for an unforgettable dining experience.
                  </p>
                </div>
              </div>

              {statusMsg && (
                <div
                  className={`p-4 rounded-2xl mb-6 text-sm font-semibold flex items-center gap-3 ${
                    statusMsg.type === "success"
                      ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
                      : "bg-rose-50 text-rose-700 border border-rose-200"
                  }`}
                >
                  {statusMsg.text}
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="flex items-center gap-2 text-sm font-bold text-gray-700 ml-1">
                      <CiUser className="text-[#0f7d12]" size={18} /> Customer
                      Name
                    </label>
                    <input
                      type="text"
                      name="name"
                      placeholder="Enter your full name"
                      required
                      value={formData.name}
                      onChange={handleChange}
                      className="w-full px-5 py-4 rounded-2xl border border-zinc-100 bg-zinc-50 focus:bg-white focus:border-amber-500 focus:ring-4 focus:ring-amber-500/10 outline-none transition-all font-medium"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="flex items-center gap-2 text-sm font-bold text-gray-700 ml-1">
                      <CiPhone className="text-[#0f7d12]" size={18} /> Mobile
                      Number
                    </label>
                    <input
                      type="tel"
                      name="mobile"
                      placeholder="Enter 10 digit number"
                      required
                      value={formData.mobile}
                      onChange={handleChange}
                      minLength={10}
                      maxLength={10}
                      pattern="[0-9]{10}"
                      title="Please enter a valid 10-digit mobile number"
                      onInput={(e) => (e.target.value = e.target.value.replace(/[^0-9]/g, ''))}
                      className="w-full px-5 py-4 rounded-2xl border border-zinc-100 bg-zinc-50 focus:bg-white focus:border-amber-500 focus:ring-4 focus:ring-amber-500/10 outline-none transition-all font-medium"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="flex items-center gap-2 text-sm font-bold text-gray-700 ml-1">
                    <CiMail className="text-[#0f7d12]" size={18} /> Email
                    Address
                  </label>
                  <input
                    type="email"
                    name="email"
                    placeholder="john@example.com"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full px-5 py-4 rounded-2xl border border-zinc-100 bg-zinc-50 focus:bg-white focus:border-amber-500 focus:ring-4 focus:ring-amber-500/10 outline-none transition-all font-medium"
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div className="space-y-2">
                    <label className="flex items-center gap-2 text-sm font-bold text-gray-700 ml-1">
                      <CiCalendarDate className="text-[#0f7d12]" size={18} />{" "}
                      Booking Date
                    </label>
                    <input
                      type="date"
                      name="date"
                      required
                      value={formData.date}
                      onChange={handleChange}
                      className="w-full px-5 py-4 rounded-2xl border border-zinc-100 bg-zinc-50 focus:bg-white focus:border-[#0f7d12] focus:ring-4 focus:ring-[#0f7d12]/10 outline-none transition-all font-medium"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="flex items-center gap-2 text-sm font-bold text-gray-700 ml-1">
                      <CiTimer className="text-[#0f7d12]" size={18} /> Booking
                      Time
                    </label>
                    <input
                      type="time"
                      name="time"
                      required
                      value={formData.time}
                      onChange={handleChange}
                      className="w-full px-5 py-4 rounded-2xl border border-zinc-100 bg-zinc-50 focus:bg-white focus:border-[#0f7d12] focus:ring-4 focus:ring-[#0f7d12]/10 outline-none transition-all font-medium"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="flex items-center gap-2 text-sm font-bold text-gray-700 ml-1">
                      <CiUser className="text-[#0f7d12]" size={18} /> Guests
                    </label>
                    <select
                      name="guests"
                      value={formData.guests}
                      onChange={handleChange}
                      className="w-full px-5 py-4 rounded-2xl border border-zinc-100 bg-zinc-50 focus:bg-white focus:border-[#0f7d12] focus:ring-4 focus:ring-[#0f7d12]/10 outline-none transition-all font-medium appearance-none"
                    >
                      {[1, 2, 3, 4, 5, 6, 8, 10].map((num) => (
                        <option key={num} value={num}>
                          {num} Guests
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="flex items-center gap-2 text-sm font-bold text-gray-700 ml-1">
                    <CiViewBoard className="text-[#0f7d12]" size={18} /> Special
                    Request
                  </label>
                  <textarea
                    name="request"
                    rows="4"
                    placeholder="E.g. Window seat, anniversary celebration, allergies..."
                    value={formData.request}
                    onChange={handleChange}
                    className="w-full px-5 py-4 rounded-2xl border border-zinc-100 bg-zinc-50 focus:bg-white focus:border-[#0f7d12] focus:ring-4 focus:ring-[#0f7d12]/10 outline-none transition-all font-medium resize-none"
                  ></textarea>
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-5 bg-[#0f7d12] text-white font-bold rounded-2xl shadow-xl shadow-amber-200 hover:bg-[#0f7d12] active:scale-[0.99] transition-all text-xl mt-4 disabled:opacity-70 disabled:cursor-not-allowed"
                >
                  {isSubmitting ? "Submitting..." : "Book Your Table"}
                </button>
              </form>
            </div>
          </div>

          {/* My Table Booking / Confirmation Details */}
          <div className="lg:col-span-5">
            <div className="sticky top-32 space-y-8">
              <div className="bg-zinc-900 rounded-[40px] p-8 md:p-10 text-white shadow-2xl border border-zinc-800">
                <div className="flex items-center justify-between mb-8 pb-6 border-b border-zinc-800">
                  <h3 className="text-2xl font-bold">My Table Booking</h3>
                  <div className="px-4 py-1.5 bg-[#0f7d12]/10 text-[#0f7d12] rounded-full text-[10px] font-black uppercase tracking-widest border border-[#0f7d12]/20">
                    Live Status
                  </div>
                </div>

                {bookingDetails ? (
                  <div className="space-y-8">
                    <div className="flex justify-between items-center bg-zinc-800/50 p-6 rounded-3xl border border-zinc-800">
                      <div>
                        <p className="text-zinc-500 text-xs font-bold uppercase tracking-widest mb-1">
                          Booking ID
                        </p>
                        <p className="text-xl font-black text-[#0f7d12]">
                          {bookingDetails.bookingId}
                        </p>
                      </div>
                      <div className="text-right">
                        <p className="text-zinc-500 text-xs font-bold uppercase tracking-widest mb-1">
                          Status
                        </p>
                        <span className="inline-flex items-center gap-1.5 text-emerald-400 font-bold">
                          <CiCircleCheck size={18} /> {bookingDetails.status}
                        </span>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-y-8 px-2">
                      <div>
                        <p className="text-zinc-500 text-[10px] font-black uppercase tracking-widest mb-2">
                          Customer
                        </p>
                        <p className="font-bold">{bookingDetails.name}</p>
                      </div>
                      <div className="text-right">
                        <p className="text-zinc-500 text-[10px] font-black uppercase tracking-widest mb-2">
                          Guests
                        </p>
                        <p className="font-bold">
                          {bookingDetails.guests} Persons
                        </p>
                      </div>
                      <div>
                        <p className="text-zinc-500 text-[10px] font-black uppercase tracking-widest mb-2">
                          Date
                        </p>
                        <p className="font-bold">{bookingDetails.date}</p>
                      </div>
                      <div className="text-right">
                        <p className="text-zinc-500 text-[10px] font-black uppercase tracking-widest mb-2">
                          Time
                        </p>
                        <p className="font-bold">{bookingDetails.time}</p>
                      </div>
                      <div>
                        <p className="text-zinc-500 text-[10px] font-black uppercase tracking-widest mb-2">
                          Table Type
                        </p>
                        <p className="font-bold text-amber-400/80">
                          {bookingDetails.tableType}
                        </p>
                      </div>
                      <div className="text-right">
                        <p className="text-zinc-500 text-[10px] font-black uppercase tracking-widest mb-2">
                          Table No.
                        </p>
                        <p className="text-2xl font-black text-amber-500">
                          #{bookingDetails.tableNumber}
                        </p>
                      </div>
                    </div>

                    <div className="p-6 bg-zinc-800/30 rounded-3xl border border-dashed border-zinc-700">
                      <p className="text-zinc-500 text-[10px] font-black uppercase tracking-widest mb-2">
                        Notes
                      </p>
                      <p className="text-sm text-zinc-300 italic">
                        {bookingDetails.request ||
                          "No special requests mentioned."}
                      </p>
                    </div>

                    <p className="text-center text-[10px] text-zinc-600 font-bold uppercase tracking-widest">
                      Please arrive 15 minutes prior to your booking time.
                    </p>
                  </div>
                ) : (
                  <div className="py-20 text-center space-y-6">
                    <div className="size-20 bg-zinc-800 rounded-full flex items-center justify-center mx-auto border border-zinc-700">
                      <CiBurger size={40} className="text-zinc-600" />
                    </div>
                    <div className="max-w-xs mx-auto">
                      <p className="text-zinc-400 font-medium">
                        No active reservations found.
                      </p>
                      <p className="text-zinc-600 text-xs mt-2 leading-relaxed">
                        Fill out the form to reserve your table and see your
                        booking details here.
                      </p>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Restaurant;
