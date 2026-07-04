import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import {
  CiCircleChevLeft,
  CiCircleCheck,
  CiWifiOn,
  CiCoffeeCup,
  CiDesktop,
  CiSettings,
  CiUser,
  CiTimer,
  CiWallet,
} from "react-icons/ci";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay, Thumbs, FreeMode } from "swiper/modules";

// Import Swiper styles
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import "swiper/css/thumbs";
import "swiper/css/free-mode";

import room1 from "../assets/about/about1.avif";
import room2 from "../assets/about/photo1.avif";
import room3 from "../assets/about/photo2.avif";
import API from "../utils/api";

const HOUSE_RULES = [
  "Check-in time is 2:00 PM.",
  "Check-out time is 11:00 AM.",
  "Valid Government ID proof required at check-in.",
  "Pets are not allowed in the rooms.",
  "Smoking is strictly prohibited inside the rooms.",
];

const AMENITY_ICONS = {
  "free wifi": <CiWifiOn size={24} />,
  "wifi": <CiWifiOn size={24} />,
  "tv": <CiDesktop size={24} />,
  "smart tv": <CiDesktop size={24} />,
  "ac": <CiSettings size={24} />,
  "air conditioning": <CiSettings size={24} />,
  "room service": <CiCoffeeCup size={24} />,
  "food": <CiCoffeeCup size={24} />,
  "minibar": <CiWallet size={24} />,
  "mini bar": <CiWallet size={24} />,
  "butler": <CiUser size={24} />,
};

const getAmenityWithIcon = (name) => {
  const normalized = name.toLowerCase().trim();
  const icon = AMENITY_ICONS[normalized] || AMENITY_ICONS["room service"];
  return { name, icon };
};

const RoomDetails = () => {
  const { id } = useParams();
  const [thumbsSwiper, setThumbsSwiper] = useState(null);
  const [room, setRoom] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchRoomDetails = async () => {
      setLoading(true);
      try {
        const response = await API.get(`/hotel/rooms/${id}`);
        if (response.data.success && response.data.data) {
          setRoom(response.data.data);
        }
      } catch (err) {
        console.error("Error fetching room details:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchRoomDetails();
    window.scrollTo(0, 0);
  }, [id]);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-zinc-50">
        <div className="animate-spin rounded-full h-10 w-10 border-t-2 border-b-2 border-amber-600"></div>
      </div>
    );
  }

  if (!room) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen bg-zinc-50 text-center px-4">
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Room Not Found</h2>
        <p className="text-gray-500 mb-8">The requested room details could not be found or does not exist.</p>
        <Link to="/rooms" className="px-6 py-3 bg-amber-600 text-white font-bold rounded-xl shadow-lg">
          Back to All Rooms
        </Link>
      </div>
    );
  }

  const serverUrl = import.meta.env.VITE_API_URL ? import.meta.env.VITE_API_URL.replace('/api', '') : 'http://localhost:3005';
  const roomImages = [room1, room2, room3];
  const roomNum = room.roomNumber ? parseInt(room.roomNumber) : 0;

  const formattedImages = room.images && room.images.length > 0
    ? room.images.map(img => img.startsWith('http') ? img : `${serverUrl}/${img.replace(/\\/g, '/').replace(/^src\//, '')}`)
    : [roomImages[roomNum % roomImages.length]];

  const mappedAmenities = room.amenities && room.amenities.length > 0
    ? room.amenities.map(getAmenityWithIcon)
    : [];

  const roomDetails = {
    _id: room._id,
    name: room.roomNumber ? `Room ${room.roomNumber} - ${room.category?.name || room.roomType}` : (room.category?.name || "Luxury Suite"),
    category: room.category?.name || "Suite Room",
    type: room.roomType || "King",
    price: room.price || 25000,
    maxGuests: room.roomType === 'Single' ? 2 : (room.roomType === 'Double' ? 3 : 4),
    description: room.description || "Experience the ultimate in luxury and comfort with our curated suite of premium services.",
    amenities: mappedAmenities,
    rules: HOUSE_RULES,
    images: formattedImages,
  };

  return (
    <div className="bg-zinc-50 min-h-screen font-geist pt-10 pb-20">
      <style>{`
        .room-swiper .swiper-button-next,
        .room-swiper .swiper-button-prev {
          background-color: white;
          width: 36px;
          height: 36px;
          border-radius: 50%;
          color: #d97706;
          box-shadow: 0 4px 12px rgba(0,0,0,0.1);
        }
        .room-swiper .swiper-button-next:after,
        .room-swiper .swiper-button-prev:after {
          font-size: 10px;
          font-weight: bold;
        }
        .room-swiper .swiper-pagination-bullet-active {
          background: #d97706;
        }
        .thumbs-swiper .swiper-slide-thumb-active {
          border: 2px solid #d97706;
          opacity: 1 !important;
        }
      `}</style>

      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Breadcrumb / Back */}
        <Link
          to="/rooms"
          className="inline-flex items-center gap-2 text-gray-500 mb-10 font-bold group"
        >
          <CiCircleChevLeft
            size={28}
            className="group-hover:-translate-x-1 transition-transform"
          />
          Back to All Rooms
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Left Column: Images & Main Content */}
          <div className="lg:col-span-8 space-y-12">
            {/* Image Gallery with Swiper */}
            <div className="space-y-6">
              <div className="h-125 rounded-[40px] overflow-hidden shadow-md border border-zinc-100 bg-white">
                <Swiper
                  loop={true}
                  spaceBetween={10}
                  navigation={true}
                  pagination={{ clickable: true }}
                  autoplay={{
                    delay: 3500,
                    disableOnInteraction: false,
                  }}
                  thumbs={{ swiper: thumbsSwiper && !thumbsSwiper.destroyed ? thumbsSwiper : null }}
                  modules={[Navigation, Pagination, Autoplay, Thumbs, FreeMode]}
                  className="room-swiper h-full w-full"
                >
                  {roomDetails.images.map((img, index) => (
                    <SwiperSlide key={index}>
                      <img
                        src={img}
                        alt={`${roomDetails.name} ${index + 1}`}
                        className="w-full h-full object-cover"
                      />
                    </SwiperSlide>
                  ))}
                </Swiper>
              </div>

              {/* Thumbnails Swiper */}
              <div className="px-2">
                <Swiper
                  onSwiper={setThumbsSwiper}
                  loop={false}
                  spaceBetween={16}
                  slidesPerView={4}
                  freeMode={true}
                  watchSlidesProgress={true}
                  modules={[FreeMode, Navigation, Thumbs]}
                  className="thumbs-swiper h-24 md:h-32"
                >
                  {roomDetails.images.map((img, index) => (
                    <SwiperSlide 
                      key={index}
                      className="rounded-2xl overflow-hidden cursor-pointer opacity-60 transition-opacity"
                    >
                      <img
                        src={img}
                        alt="Thumbnail"
                        className="w-full h-full object-cover"
                      />
                    </SwiperSlide>
                  ))}
                </Swiper>
              </div>
            </div>

            {/* Room Header Info (Mobile Only) */}
            <div className="lg:hidden bg-white p-8 rounded-3xl shadow-md border border-zinc-100 space-y-4">
              <p className="text-amber-600 font-black uppercase tracking-widest text-xs">
                {roomDetails.category}
              </p>
              <h1 className="text-3xl font-bold text-gray-900">
                {roomDetails.name}
              </h1>
              <div className="flex items-center gap-4 text-gray-500 text-sm font-medium pb-4 border-b">
                <span>{roomDetails.type}</span>
                <span>•</span>
                <span>Max {roomDetails.maxGuests} Guests</span>
              </div>
              <div className="flex justify-between items-center pt-2">
                <span className="text-2xl font-bold text-gray-900">
                  ₹{roomDetails.price}
                  <span className="text-sm text-gray-400 font-normal">
                    {" "}
                    /night
                  </span>
                </span>
                <Link
                  to="/booking"
                  state={{ roomId: roomDetails._id }}
                  className="bg-amber-600 text-white px-8 py-3 rounded-xl font-bold"
                >
                  Book Now
                </Link>
              </div>
            </div>

            {/* Description */}
            <div className="bg-white p-10 rounded-4xl shadow-md border border-zinc-100">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">
                Room <span className="text-amber-600">Description</span>
              </h2>
              <p className="text-gray-600 leading-relaxed text-lg">
                {roomDetails.description}
              </p>
            </div>

            {/* Amenities Grid */}
            <div className="bg-white p-10 rounded-4xl shadow-md border border-zinc-100">
              <h2 className="text-2xl font-bold text-gray-900 mb-8">
                Premium <span className="text-amber-600">Amenities</span>
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
                {roomDetails.amenities.map((item, index) => (
                  <div
                    key={index}
                    className="flex items-center gap-4 p-4 rounded-2xl bg-zinc-50 border border-zinc-100"
                  >
                    <div className="text-amber-600 bg-white p-3 rounded-xl">
                      {item.icon}
                    </div>
                    <span className="text-gray-700 font-semibold text-sm">
                      {item.name}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Rules Section */}
            <div className="bg-white p-10 rounded-4xl shadow-md border border-zinc-100">
              <h2 className="text-2xl font-bold text-gray-900 mb-8">
                House <span className="text-amber-600">Rules</span> & Policy
              </h2>
              <div className="space-y-4">
                {roomDetails.rules.map((rule, index) => (
                  <div key={index} className="flex items-start gap-4">
                    <CiCircleCheck
                      className="text-amber-500 mt-1 shrink-0"
                      size={22}
                    />
                    <p className="text-gray-600 font-medium">{rule}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column: Sticky Booking Card (Desktop) */}
          <div className="hidden lg:block lg:col-span-4">
            <div className="sticky top-32 space-y-6">
              <div className="bg-white p-8 rounded-[40px] shadow-md border border-zinc-100">
                <div className="mb-8">
                  <p className="text-amber-600 font-black uppercase tracking-[0.2em] text-[10px] mb-2">
                    {roomDetails.category}
                  </p>
                  <h1 className="text-3xl font-bold text-gray-900 leading-tight mb-4">
                    {roomDetails.name}
                  </h1>
                  <div className="flex items-center gap-4 text-gray-400 text-xs font-bold uppercase tracking-wider">
                    <span>{roomDetails.type}</span>
                    <span>•</span>
                    <span className="flex items-center gap-1.5">
                      <CiUser size={16} /> {roomDetails.maxGuests} Guests
                    </span>
                  </div>
                </div>

                <div className="space-y-6 mb-10">
                  <div className="flex justify-between items-center py-4 border-y border-zinc-50">
                    <span className="text-gray-500 font-medium">
                      Price per night
                    </span>
                    <span className="text-3xl font-bold text-gray-900">
                      {roomDetails.price}
                    </span>
                  </div>

                  <div className="space-y-3">
                    <div className="flex items-center gap-3 text-sm text-gray-500 font-medium bg-zinc-50 p-4 rounded-2xl">
                      <CiTimer size={20} className="text-amber-600" />
                      <span>Instant Confirmation</span>
                    </div>
                    <div className="flex items-center gap-3 text-sm text-gray-500 font-medium bg-zinc-50 p-4 rounded-2xl">
                      <CiWallet size={20} className="text-amber-600" />
                      <span>Secure Payment Options</span>
                    </div>
                  </div>
                </div>

                <Link
                  to="/booking"
                  state={{ roomId: roomDetails._id }}
                  className="block w-full py-3 bg-amber-600 text-white text-center font-bold rounded-[20px] hover:bg-amber-700 text-lg"
                >
                  Confirm Booking
                </Link>

                <p className="text-center text-[10px] text-gray-400 font-bold uppercase tracking-widest mt-6">
                  No hidden fees • Best price guarantee
                </p>
              </div>

              {/* Need Help Card */}
              <div className="bg-linear-to-br from-amber-600 to-amber-700 p-8 rounded-[40px] text-white">
                <h4 className="text-xl font-bold mb-2">Need Assistance?</h4>
                <p className="text-amber-100 text-sm mb-6 leading-relaxed">
                  Our concierge is available 24/7 to help with your special
                  requests or booking inquiries.
                </p>
                <Link
                  to="/contact"
                  className="inline-block px-6 py-2.5 bg-white text-amber-600 rounded-xl font-bold text-sm active:scale-95 transition-all"
                >
                  Contact Support
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RoomDetails;
