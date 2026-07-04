// eslint-disable-next-line no-unused-vars
import React from 'react'
import { Link } from 'react-router-dom'
import hotelImage from '../assets/hero_img.jpg'

const HeroSection = () => {
  return (
    <section
      className="relative w-full min-h-[91vh] flex items-center bg-[#0d0e15] overflow-hidden"
      style={{
        backgroundImage:
          `linear-gradient(to right, rgba(13, 14, 21, 0.95) 0%, rgba(13, 14, 21, 0.8) 40%, rgba(13, 14, 21, 0.3) 100%), url(${hotelImage})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <style>{`
                @import url('https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600;700&display=swap');
                
                .font-poppins {
                    font-family: 'Poppins', sans-serif;
                }

                
            `}</style>

      {/* Subtle Gradient Glows for Background */}
      <div className="absolute bottom-[-10%] right-[10%] w-100 h-10 bg-[#4c1d95]/20 rounded-full blur-[100px] pointer-events-none"></div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 w-full flex flex-col items-start justify-center text-left font-poppins pt-20">
        {/* Main Heading */}
        <h1 className="text-3xl md:text-5xl lg:text-[55px] font-bold text-white leading-[1.1] mb-6 tracking-tight animate-fade-in-up">
          Discover The Perfect Balance of 
          <span className='text-green-500'> Hospitality</span>
          , Luxury And Comfort
        </h1>

        {/* Subtitle */}
        <p className="text-[#9ca3af] text-lg md:text-xl max-w-xl mb-12 animate-fade-in-up animation-delay-100 leading-relaxed font-light">
          Experience the height of luxury, fine dining, and bespoke service. Enjoy curated amenities, premium accommodations, and seamless comfort throughout your entire stay
        </p>

        {/* Call to Action Buttons */}
        <div className="flex flex-wrap items-center gap-5 mb-20 animate-fade-in-up animation-delay-200">
          <Link to="/booking">
            <button className="group flex items-center justify-center gap-2 bg-[#71d673] hover:bg-[#31a535] text-black px-8 py-3.5 rounded-xl font-medium transition-all duration-300 active:scale-95">
              Book Your Stay
              <svg
                className="w-5 h-5 transform group-hover:translate-x-1.5 transition-transform duration-300"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2.5}
                  d="M14 5l7 7m0 0l-7 7m7-7H3"
                />
              </svg>
            </button>
          </Link>

          <Link to="/bookTable">
            <button className="group flex items-center justify-center gap-2 px-8 py-3.5  rounded-xl font-medium text-white bg-[#1a1b23] border border-gray-700 hover:border-gray-500 hover:bg-[#232530] transition-all duration-300 active:scale-95">
              Book Your Table
              <svg
                className="w-5 h-5 transform group-hover:translate-x-1.5 transition-transform duration-300"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2.5}
                  d="M14 5l7 7m0 0l-7 7m7-7H3"
                />
              </svg>
            </button>
          </Link>
        </div>

        {/* Bottom Stats Section */}
        <div className="flex border-t border-gray-800/60 pt-8 w-full max-w-2xl animate-fade-in-up animation-delay-300">
          <div className="flex items-center gap-8 md:gap-14">
            {/* Stat 1 */}
            <div className="flex flex-col">
              <span className="text-white text-3xl md:text-4xl font-bold tracking-tight">
                50+
              </span>
              <span className="text-[#6b7280] text-sm md:text-base mt-1.5 font-medium">
                Luxury Rooms
              </span>
            </div>

            {/* Vertical Divider */}
            <div className="w-px h-12 bg-gray-800"></div>

            {/* Stat 2 */}
            <div className="flex flex-col">
              <span className="text-white text-3xl md:text-4xl font-bold tracking-tight">
                2k+
              </span>
              <span className="text-[#6b7280] text-sm md:text-base mt-1.5 font-medium">
                Happy Guests
              </span>
            </div>

            {/* Vertical Divider */}
            <div className="w-px h-12 bg-gray-800"></div>

            {/* Stat 3 */}
            <div className="flex flex-col">
              <span className="text-white text-3xl md:text-4xl font-bold tracking-tight">
                24/7
              </span>
              <span className="text-[#6b7280] text-sm md:text-base mt-1.5 font-medium">
                Support
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default HeroSection
