    import 'react';
import { Link, useNavigate } from 'react-router-dom';
import room1 from '../assets/about/about1.avif';
import room2 from '../assets/about/photo1.avif';
import room3 from '../assets/about/photo2.avif';

const PopularRooms = () => {
  const navigate = useNavigate();
  const rooms = [
    {
      id: 1,
      name: "Presidential Suite",
      type: "King / Luxury",
      price: 36000,
      image: room1
    },
    {
      id: 2,
      name: "Deluxe Ocean View",
      type: "Double / AC",
      price: 25600,
      image: room2
    },
    {
      id: 3,
      name: "Executive Studio",
      type: "Single / AC",
      price: 14400,
      image: room3
    }
  ];

  return (
    <section className="py-15 px-6 lg:px-24 bg-white font-geist">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Our Most <span className="text-[#cab330]">Popular</span> Rooms</h2>
            <p className="text-gray-500 max-w-xl">Handpicked accommodations designed for ultimate comfort and style. Experience the best we have to offer.</p>
          </div>
          <Link to="/rooms" className="text-[#cab330] font-semibold hover:underline flex items-center gap-2 transition-all hover:translate-x-1">
            View All Rooms
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {rooms.map((room) => (
            <div
              key={room.id}
              className="group bg-white rounded-3xl overflow-hidden border border-zinc-100 shadow-md cursor-pointer"
              onClick={() => navigate(`/rooms/${room.id}`)}
            >
              <div className="relative h-64 overflow-hidden">
                <img src={room.image} alt={room.name} className="w-full h-full object-cover " />
                <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-4 py-1.5 rounded-full text-sm font-bold text-gray-900">
                  ₹{room.price}/night
                </div>
              </div>
              <div className="p-8">
                <p className="text-[#cab330] text-sm font-bold uppercase tracking-wider mb-2">{room.type}</p>
                <h3 className="text-2xl font-bold text-gray-900 mb-6">{room.name}</h3>
                <div className="flex gap-4">
                  <Link to={`/rooms/${room.id}`} className="flex-1 text-center py-3 rounded-xl border border-zinc-200 text-gray-700 font-semibold hover:bg-zinc-50 transition-all active:scale-95" onClick={(e) => e.stopPropagation()}>
                    View Details
                  </Link>
                  <Link to="/booking" className="flex-1 text-center py-3 rounded-xl bg-[#0f7d12] text-white font-semibold hover:bg-[#005f17] transition-all active:scale-95" onClick={(e) => e.stopPropagation()}>
                    Book Now
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PopularRooms;
