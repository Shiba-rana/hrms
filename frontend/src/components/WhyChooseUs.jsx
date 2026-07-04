import { CiCircleCheck, CiLock, CiHeadphones, CiTimer, CiBurger, CiHome } from 'react-icons/ci';

const WhyChooseUs = () => {
  const features = [
    {
      title: "Comfortable Rooms",
      desc: "Elegantly designed rooms with premium bedding and modern amenities.",
      icon: <CiHome size={32} />
    },
    {
      title: "Quality Food",
      desc: "Exquisite culinary creations prepared with fresh, locally sourced ingredients.",
      icon: <CiBurger size={32} />
    },
    {
      title: "Easy Online Booking",
      desc: "A seamless and intuitive booking process for rooms and restaurant tables.",
      icon: <CiCircleCheck size={32} />
    },
    {
      title: "Fast Service",
      desc: "Quick response times for all your requests, ensuring a hassle-free stay.",
      icon: <CiTimer size={32} />
    },
    {
      title: "Secure Payment",
      desc: "Robust encryption protocols to protect your sensitive financial information.",
      icon: <CiLock size={32} />
    },
    {
      title: "Customer Support",
      desc: "Dedicated 24/7 assistance to cater to your every need and query.",
      icon: <CiHeadphones size={32} />
    }
  ];

  return (
    <section className="py-15 px-6 lg:px-24 bg-zinc-50 font-geist">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Why <span className="text-violet-600">Choose</span> Us</h2>
          <p className="text-gray-500 max-w-2xl mx-auto">Discover the reasons why guests prefer our hospitality and restaurant services year after year.</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-12 gap-y-16">
          {features.map((feature, index) => (
            <div key={index} className="space-y-4">
              <div className="text-violet-600 mb-6">
                {feature.icon}
              </div>
              <h3 className="text-xl font-bold text-gray-900">{feature.title}</h3>
              <p className="text-gray-500 leading-relaxed">{feature.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
