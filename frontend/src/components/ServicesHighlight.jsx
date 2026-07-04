import { CiClock1, CiCoffeeCup, CiDeliveryTruck, CiCalendar, CiShop } from 'react-icons/ci';

const ServicesHighlight = () => {
  const services = [
    {
      title: "Room Booking",
      desc: "Instant booking with real-time availability and best price guarantee.",
      icon: <CiCalendar size={32} />,
      color: "bg-purple-100 text-purple-600"
    },
    {
      title: "Table Booking",
      desc: "Reserve your preferred table at our gourmet restaurant in seconds.",
      icon: <CiShop size={32} />,
      color: "bg-orange-100 text-orange-600"
    },
    {
      title: "Food Order by Call",
      desc: "Our dedicated hotline is available 24/7 for your specific food cravings.",
      icon: <CiDeliveryTruck size={32} />,
      color: "bg-blue-100 text-blue-600"
    },
    {
      title: "Room Service",
      desc: "Enjoy fine dining from the comfort of your room with our fast delivery.",
      icon: <CiCoffeeCup size={32} />,
      color: "bg-pink-100 text-pink-600"
    },
    {
      title: "Restaurant Service",
      desc: "Experience professional hospitality and world-class culinary art.",
      icon: <CiClock1 size={32} />,
      color: "bg-emerald-100 text-emerald-600"
    }
  ];

  return (
    <section className="py-15 px-6 lg:px-24 bg-white font-geist">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Our Premium <span className="text-[#0f7d12]">Services</span></h2>
          <p className="text-gray-500 max-w-2xl mx-auto">We offer a wide range of services designed to make your stay comfortable, convenient, and truly memorable.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div key={index} className="flex gap-6 p-8 rounded-3xl border border-zinc-100 hover:border-violet-100 transition-colors group">
              <div className={`shrink-0 w-16 h-16 rounded-2xl flex items-center justify-center ${service.color} transition-transform group-hover:scale-110`}>
                {service.icon}
              </div>
              <div className="space-y-2">
                <h3 className="text-xl font-bold text-gray-900">{service.title}</h3>
                <p className="text-gray-500 leading-relaxed">{service.desc}</p>
              </div>
            </div>
          ))}
          
          {/* Custom CTA Card */}
          <div className="bg-linear-to-br from-[#0f7d12] to-[#1a3d1b] p-8 rounded-3xl text-white flex flex-col justify-center items-center text-center space-y-4">
             <h3 className="text-2xl font-bold italic tracking-tight">And Much More...</h3>
             <p className="text-[#f0e6d2]">Contact us for any special requests or personalized services.</p>
             <button className="px-6 py-2 bg-white text-[#0f7d12] rounded-xl font-bold active:scale-95 transition-all">
                View All Services
             </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ServicesHighlight;
