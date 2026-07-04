import  'react';
import { Link } from 'react-router-dom';

const ShortIntro = () => {
  return (
    <section className="py-15 px-6 lg:px-24 bg-white font-geist">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          {/* Hotel Intro */}
          <div className="space-y-6 animate-fade-in">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 leading-tight">
              Experience the Pinnacle of <span className="text-[#0f7d12]">Luxury</span>
            </h2>
            <p className="text-gray-600 leading-relaxed text-lg">
              Our hotel offers a sanctuary of elegance and comfort. From breathtaking views to world-class amenities, every detail is designed to provide you with an unforgettable stay. Whether you're here for business or leisure, our dedicated team ensures your experience is nothing short of extraordinary.
            </p>
            <div className="flex gap-4 pt-4">
              <Link to="/about" className="text-[#0f7d12] font-semibold hover:underline flex items-center gap-2 transition-all">
                Learn More About Our Hotel
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </Link>
            </div>
          </div>

          {/* Restaurant Intro */}
          <div className="space-y-6 animate-fade-in animation-delay-200">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 leading-tight">
              A Culinary <span className="text-[#0f7d12]">Journey</span> Awaits
            </h2>
            <p className="text-gray-600 leading-relaxed text-lg">
              Indulge in a symphony of flavors at our signature restaurant. Our master chefs combine fresh, locally-sourced ingredients with innovative techniques to create dishes that delight the senses. From intimate dinners to celebratory feasts, we provide the perfect setting for every occasion.
            </p>
            <div className="flex gap-4 pt-4">
              <Link to="/restaurant" className="text-[#0f7d12] font-semibold hover:underline flex items-center gap-2 transition-all">
                Explore Our Menu
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </Link>
            </div>
          </div>
        </div>

        {/* Service Highlight Banner */}
        <div className="mt-20 p-8 md:p-12 rounded-3xl bg-linear-to-r from-[#0f7d12] to-[#005f17] text-white shadow-xl flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="max-w-2xl">
            <h3 className="text-2xl md:text-3xl font-bold mb-4">World-Class Services at Your Fingertips</h3>
            <p className="text-indigo-100 text-lg">
              We pride ourselves on delivering exceptional service that exceeds expectations. From 24/7 room service to personalized concierge assistance, we are here to cater to your every need.
            </p>
          </div>
          <Link to="/contact" className="bg-white text-[#0f7d12] px-8 py-3 rounded-xl font-bold hover:bg-indigo-50 transition-all active:scale-95 whitespace-nowrap">
            Contact Us
          </Link>
        </div>
      </div>
    </section>
  );
};

export default ShortIntro;
