import { Link } from 'react-router-dom';
import { CiCalendar, CiShop, CiPhone } from 'react-icons/ci';

const QuickBooking = () => {
  const actions = [
    {
      title: "Reserve a Room",
      description: "Find the perfect space for your stay with ease.",
      icon: <CiCalendar size={40} />,
      link: "/booking",
      btnText: "Book Room",
      color: "bg-[#0f7d12]"
    },
    {
      title: "Book a Table",
      description: "Secure your spot for a fine dining experience.",
      icon: <CiShop size={40} />,
      link: "/bookTable",
      btnText: "Book Table",
      color: "bg-[#E0724A]"
    },
    {
      title: "Order Food",
      description: "Delivered to your room or ready for pickup.",
      icon: <CiPhone size={40} />,
      link: "/restaurant",
      btnText: "Order Now",
      color: "bg-blue-500"
    }
  ];

  return (
    <section className="py-15 px-6 lg:px-24 bg-zinc-50 font-geist">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">Quick <span className="text-[#0f7d12]">Booking</span> Services</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {actions.map((action, index) => (
            <div key={index} className="bg-white p-8 rounded-2xl border border-zinc-100 flex flex-col items-center text-center shadow-md">
              <div className={`p-4 rounded-full text-white ${action.color} mb-6`}>
                {action.icon}
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">{action.title}</h3>
              <p className="text-gray-500 mb-8">{action.description}</p>
              <Link to={action.link} className={`w-full py-3 rounded-xl text-white font-semibold ${action.color} active:scale-95 transition-all`}>
                {action.btnText}
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default QuickBooking;
