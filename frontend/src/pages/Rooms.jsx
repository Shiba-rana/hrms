import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  CiSliderHorizontal,
  CiSearch,
  CiSettings,
  CiUser,
} from "react-icons/ci";
import about_img from "../assets/about/about_img.avif";
import room1 from "../assets/about/about1.avif";
import room2 from "../assets/about/photo1.avif";
import room3 from "../assets/about/photo2.avif";
import API from "../utils/api";

const Rooms = () => {
  const navigate = useNavigate();
  const [filters, setFilters] = useState({
    category: "All",
    acType: "All",
    priceRange: 60000,
    availability: "All",
  });

  const [searchQuery, setSearchQuery] = useState("");
  const [roomsList, setRoomsList] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchRooms = async () => {
      setLoading(true);
      try {
        const response = await API.get("/hotel/rooms?limit=50");
        if (response.data.success && response.data.data?.rooms) {
          const serverUrl = import.meta.env.VITE_API_URL ? import.meta.env.VITE_API_URL.replace('/api', '') : 'http://localhost:3005';
          const roomImages = [room1, room2, room3];
          const formattedRooms = response.data.data.rooms.map((item, idx) => ({
            id: item._id,
            name: item.roomNumber ? `Room ${item.roomNumber} - ${item.category?.name || item.roomType}` : (item.category?.name || "Luxury Suite"),
            category: item.category?.name || "Suite Room",
            type: item.roomType || "King",
            acType: item.acType || "AC",
            price: item.price || 25000,
            maxGuests: item.roomType === 'Single' ? 2 : (item.roomType === 'Double' ? 3 : 4),
            availability: item.status || "Available",
            image: item.images && item.images.length > 0 ? (item.images[0].startsWith('http') ? item.images[0] : `${serverUrl}/${item.images[0].replace(/\\/g, '/').replace(/^src\//, '')}`) : roomImages[(item.roomNumber ? parseInt(item.roomNumber) : idx) % roomImages.length],
            amenities: item.amenities && item.amenities.length > 0 ? item.amenities : ["Free Wifi", "TV", "AC", "Room Service"],
          }));
          setRoomsList(formattedRooms);
        } else {
          setRoomsList([]);
        }
      } catch (error) {
        console.error("Error fetching rooms:", error);
        setRoomsList([]);
      } finally {
        setLoading(false);
      }
    };

    fetchRooms();
  }, []);

  const categories = [
    "All",
    "Regular Room",
    "Deluxe Room",
    "Suite Room",
    "Family Room",
  ];

  const filteredRooms = roomsList.filter((room) => {
    const matchesCategory =
      filters.category === "All" || room.category === filters.category;
    const matchesAc =
      filters.acType === "All" || room.acType === filters.acType;
    const matchesPrice = room.price <= filters.priceRange;
    const matchesAvailability =
      filters.availability === "All" ||
      room.availability === filters.availability;
    const matchesSearch = room.name
      .toLowerCase()
      .includes(searchQuery.toLowerCase());

    return (
      matchesCategory &&
      matchesAc &&
      matchesPrice &&
      matchesAvailability &&
      matchesSearch
    );
  });

  return (
    <div className="bg-zinc-50 min-h-screen font-geist pb-20">
      {/* Hero Header Section - Styled like About Header */}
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
            Luxury Accommodations
          </span>
          <h1 className="text-4xl md:text-6xl font-serif text-white mb-6 drop-shadow-lg italic">
            Find Your Perfect Stay
          </h1>
          <div className="w-24 h-1 bg-[#0f7d12] mx-auto"></div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-6 lg:px-8 mt-16 relative ">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Filters Sidebar */}
          <aside className="lg:col-span-1 space-y-8 animate-fade-in-left">
            <div className="bg-white p-8 rounded-3xl shadow-md border border-zinc-100 sticky top-32">
              <div className="flex items-center gap-2 mb-8 text-gray-900 font-bold text-xl border-b pb-4">
                <CiSliderHorizontal size={24} className="text-[#0f7d12]" />
                Filters
              </div>

              {/* Search */}
              <div className="mb-8">
                <label className="block text-sm font-bold text-gray-700 mb-3">
                  Search Rooms
                </label>
                <div className="relative">
                  <CiSearch
                    className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                    size={18}
                  />
                  <input
                    type="text"
                    placeholder="e.g. Suite..."
                    className="w-full pl-10 pr-4 py-2.5 bg-zinc-50 border border-zinc-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#0f7d12]/20 text-sm"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                  />
                </div>
              </div>

              {/* Categories */}
              <div className="mb-8">
                <label className="block text-sm font-bold text-gray-700 mb-3">
                  Category
                </label>
                <div className="space-y-2">
                  {categories.map((cat) => (
                    <button
                      key={cat}
                      onClick={() => setFilters({ ...filters, category: cat })}
                      className={`w-full text-left px-4 py-2.5 rounded-xl text-sm transition-all ${filters.category === cat ? "bg-[#0f7d12] text-white font-semibold" : "text-gray-500 hover:bg-zinc-100"}`}
                    >
                      {cat}
                    </button>
                  ))}
                </div>
              </div>

              {/* Price Range */}
              <div className="mb-8">
                <div className="flex justify-between items-center mb-3">
                  <label className="text-sm font-bold text-gray-700">
                    Max Price
                  </label>
                  <span className="text-[#0f7d12] font-bold">
                    ₹{filters.priceRange}
                  </span>
                </div>
                <input
                  type="range"
                  min="5000"
                  max="60000"
                  step="500"
                  className="w-full h-1.5 bg-zinc-200 rounded-lg appearance-none cursor-pointer accent-[#0f7d12]"
                  value={filters.priceRange}
                  onChange={(e) =>
                    setFilters({
                      ...filters,
                      priceRange: parseInt(e.target.value),
                    })
                  }
                />
              </div>

              {/* AC Type */}
              <div className="mb-8">
                <label className="block text-sm font-bold text-gray-700 mb-3">
                  Room Climate
                </label>
                <div className="flex flex-wrap gap-2">
                  {["All", "AC", "Non-AC"].map((type) => (
                    <button
                      key={type}
                      onClick={() => setFilters({ ...filters, acType: type })}
                      className={`flex-1 min-w-[70px] py-2 rounded-xl text-xs font-bold transition-all border ${filters.acType === type ? "bg-zinc-900 text-white border-zinc-900" : "bg-white text-gray-500 border-zinc-200 hover:bg-zinc-50"}`}
                    >
                      {type}
                    </button>
                  ))}
                </div>
              </div>

              {/* Availability */}
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-3">
                  Availability
                </label>
                <div className="flex flex-wrap gap-2">
                  {["All", "Available", "Unavailable"].map((status) => (
                    <button
                      key={status}
                      onClick={() =>
                        setFilters({ ...filters, availability: status })
                      }
                      className={`flex-1 min-w-[70px] py-2 rounded-xl text-[10px] font-bold transition-all border ${filters.availability === status ? "bg-[#0f7d12] text-white border-[#0f7d12]" : "bg-white text-gray-500 border-zinc-200 hover:bg-zinc-50"}`}
                    >
                      {status === "All" ? "Show All" : status}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </aside>

          {/* Room List Grid */}
          <main className="lg:col-span-3 space-y-8 animate-fade-in-up"
            
          >
            {loading ? (
              <div className="flex justify-center items-center h-64">
                <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-amber-600"></div>
              </div>
            ) : filteredRooms.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
                {filteredRooms.map((room) => (
                  <div
                    key={room.id}
                    className="group bg-white rounded-4xl overflow-hidden border border-zinc-100 shadow-md cursor-pointer"
                    onClick={() => navigate(`/rooms/${room.id}`)}
                  >
                    {/* Image Area */}
                    <div className="relative h-64 overflow-hidden">
                      <img
                        src={room.image}
                        alt={room.name}
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute top-6 right-6 flex flex-col gap-2">
                        <div className="bg-white/95 backdrop-blur-sm px-4 py-1.5 rounded-full text-sm font-bold text-gray-900">
                          ₹{room.price}/night
                        </div>
                        <div
                          className={`px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest text-center ${room.availability === "Available" ? "bg-emerald-500 text-white" : "bg-rose-500 text-white"}`}
                        >
                          {room.availability}
                        </div>
                      </div>
                    </div>

                    {/* Content Area */}
                    <div className="p-8">
                      <div className="flex justify-between items-start mb-4">
                        <div>
                          <p className="text-amber-600 text-[10px] font-black uppercase tracking-[0.2em] mb-1">
                            {room.category} • {room.acType}
                          </p>
                          <h3 className="text-2xl font-bold text-gray-900 group-hover:text-amber-600 transition-colors">
                            {room.name}
                          </h3>
                        </div>
                      </div>

                      <div className="flex items-center gap-6 mb-8 text-xs text-gray-500 font-medium">
                        <div className="flex items-center gap-2">
                          <CiUser size={18} className="text-zinc-400" />
                          Max {room.maxGuests} Guests
                        </div>
                        <div className="flex items-center gap-2">
                          <CiSettings size={18} className="text-zinc-400" />
                          {room.type} Type
                        </div>
                      </div>

                      {/* Facilities Mini Grid */}
                      <div className="flex flex-wrap gap-2 mb-10">
                        {room.amenities.map((amenity) => (
                          <span
                            key={amenity}
                            className="px-3 py-1 bg-zinc-50 border border-zinc-100 rounded-lg text-[10px] font-bold text-zinc-600 uppercase"
                          >
                            {amenity}
                          </span>
                        ))}
                      </div>

                      {/* Action Buttons */}
                      <div className="grid grid-cols-2 gap-4">
                        <Link
                          to={`/rooms/${room.id}`}
                          className="py-3.5 rounded-2xl border border-zinc-200 text-gray-700 font-bold text-sm hover:bg-zinc-50 text-center transition-all active:scale-95"
                          onClick={(e) => e.stopPropagation()}
                        >
                          View Details
                        </Link>
                        <Link
                          to="/booking"
                          state={{ roomId: room.id }}
                          className={`py-3.5 rounded-2xl font-bold text-sm text-center transition-all active:scale-95 ${room.availability === "Available" ? "bg-amber-600 text-white hover:bg-amber-700" : "bg-zinc-100 text-zinc-400 cursor-not-allowed"}`}
                          onClick={(e) => {
                            e.stopPropagation();
                            if (room.availability !== "Available") {
                              e.preventDefault();
                            }
                          }}
                        >
                          Book Now
                        </Link>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="bg-white p-20 rounded-3xl text-center border border-zinc-100 shadow-md">
                <div className="size-20 bg-zinc-50 rounded-full flex items-center justify-center mx-auto mb-6">
                  <CiSearch size={40} className="text-zinc-300" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-2">
                  No Rooms Found
                </h3>
                <p className="text-gray-500">
                  We couldn't find any rooms matching your current filters. Try
                  adjusting your preferences.
                </p>
                <button
                  onClick={() =>
                    setFilters({
                      category: "All",
                      acType: "All",
                      priceRange: 1000,
                      availability: "All",
                    })
                  }
                  className="mt-8 text-[#0f7d12] font-bold hover:underline"
                >
                  Clear All Filters
                </button>
              </div>
            )}
          </main>
        </div>
      </div>
    </div>
  );
};

export default Rooms;
