import {
  FaWifi,
  FaParking,
  FaSnowflake,
  FaUtensils,
  FaBed,
  FaStar,
  FaHistory,
  FaLightbulb,
  FaBullseye,
  FaHeart,
} from "react-icons/fa";
import about_img from "../assets/about/about_img.avif";
import story_img from "../assets/about/story_img.avif";
import about1 from "../assets/about/about1.avif";
import photo1 from "../assets/about/photo1.avif";
import photo2 from "../assets/about/photo2.avif";
import CEO from "../assets/about/CEO.jfif";
import Chef from "../assets/about/Chef.jpg"; 
import GM from "../assets/about/GM.jpg";

const About = () => {
  return (
    <div className="bg-[#fffcf9] text-gray-900 min-h-screen font-sans">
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
            Discover Our Story
          </span>
          <h1 className="text-4xl md:text-6xl font-serif text-white mb-6 drop-shadow-lg italic">
            Where Heritage Meets Luxury
          </h1>
          <div className="w-24 h-1 bg-[#0f7d12] mx-auto"></div>
        </div>
      </section>

      {/* 1. Hotel & Restaurant Overview */}
      <section className="py-15 px-4 md:px-8 max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-serif text-gray-900 mb-4">
            Our Essence
          </h2>
          <p className="text-[#0f7d12] font-medium italic">
            A dual experience of comfort and flavor
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Hotel Part */}
          <div className="group relative overflow-hidden rounded-3xl shadow-2xl transition-transform duration-500 hover:-translate-y-2">
            <img
              src={about1}
              alt="Luxury Hotel"
              className="w-full h-100 object-cover "
            />
            <div className="absolute inset-0 bg-linear-to-t from-black/90 via-black/30 to-transparent p-8 flex flex-col justify-end">
              <h3 className="text-3xl font-serif text-amber-400 mb-3">
                The Residence
              </h3>
              <p className="text-gray-200 leading-relaxed mb-4">
                Our hotel offers a sanctuary of refined elegance. With
                meticulously designed rooms and personalized service, we
                redefine the art of staying.
              </p>
              <div className="flex gap-4">
                <span className="bg-white/10 backdrop-blur-md px-3 py-1 rounded-full text-xs text-white border border-white/20">
                  5-Star Luxury
                </span>
                <span className="bg-white/10 backdrop-blur-md px-3 py-1 rounded-full text-xs text-white border border-white/20">
                  Boutique Experience
                </span>
              </div>
            </div>
          </div>

          {/* Restaurant Part */}
          <div className="group relative overflow-hidden rounded-3xl shadow-2xl transition-transform duration-500 hover:-translate-y-2">
            <img
              src={story_img}
              alt="Gourmet Restaurant"
              className="w-full h-100 object-cover "
            />
            <div className="absolute inset-0 bg-linear-to-t from-black/90 via-black/30 to-transparent p-8 flex flex-col justify-end">
              <h3 className="text-3xl font-serif text-amber-400 mb-3">
                The Bistro
              </h3>
              <p className="text-gray-200 leading-relaxed mb-4">
                A culinary journey curated by master chefs. From local
                traditions to global inspirations, every plate tells a story of
                passion and flavor.
              </p>
              <div className="flex gap-4">
                <span className="bg-white/10 backdrop-blur-md px-3 py-1 rounded-full text-xs text-white border border-white/20">
                  Fine Dining
                </span>
                <span className="bg-white/10 backdrop-blur-md px-3 py-1 rounded-full text-xs text-white border border-white/20">
                  Award Winning
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Establishment Details */}
      <section className="py-15 bg-[#1a1a1a] text-white overflow-hidden relative">
        <div className="absolute top-0 right-0 w-64 h-64 bg-amber-500/10 rounded-full blur-3xl -mr-32 -mt-32"></div>
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
            <div className="relative">
              <div className="absolute -top-6 -left-6 w-24 h-24 border-t-4 border-l-4 border-[#0f7d12]"></div>
              <img
                src={story_img}
                alt="Establishment"
                className="rounded-2xl shadow-2xl relative  w-full"
              />
              <div className="absolute -bottom-10 -right-10 bg-[#0f7d12] p-8 rounded-2xl shadow-xl hidden lg:block">
                <p className="text-4xl font-serif font-bold">EST. 1995</p>
                <p className="text-sm tracking-widest uppercase opacity-80 z-10">
                  Three Decades of Legacy
                </p>
              </div>
            </div>
            <div>
              <h2 className="text-4xl font-serif mb-8 text-[#0f7d12]">
                Establishment Details
              </h2>
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="mt-1 p-2 bg-[#0f7d12]/20 rounded-lg text-[#0f7d12]">
                    <FaHistory size={24} />
                  </div>
                  <div>
                    <h4 className="text-xl font-semibold mb-1">Our History</h4>
                    <p className="text-gray-400">
                      Starting as a small boutique guest house, we have evolved
                      into a landmark of hospitality in the region.
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="mt-1 p-2 bg-[#0f7d12]/20 rounded-lg text-[#0f7d12]">
                    <FaBed size={24} />
                  </div>
                  <div>
                    <h4 className="text-xl font-semibold mb-1">Capacity</h4>
                    <p className="text-gray-400">
                      150+ Premium Suites, 3 Grand Ballrooms, and a 200-seat
                      Michelin-inspired dining hall.
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="mt-1 p-2 bg-[#0f7d12]/20 rounded-lg text-[#0f7d12]">
                    <FaStar size={24} />
                  </div>
                  <div>
                    <h4 className="text-xl font-semibold mb-1">Location</h4>
                    <p className="text-gray-400">
                      Nestled in the heart of the city's heritage district,
                      offering both convenience and serenity.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Mission, Vision and Values */}
      <section className="py-15 px-4 md:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Mission */}
            <div className="p-10 rounded-3xl bg-[#fffcf9] border border-[#0f7d12] flex flex-col items-center text-center group hover:bg-[#0f7d12]/10 transition-colors duration-300">
              <div className="w-16 h-16 bg-[#0f7d12]/20 rounded-2xl flex items-center justify-center text-[#0f7d12] mb-6 group-hover:rotate-12 transition-transform">
                <FaBullseye size={32} />
              </div>
              <h3 className="text-2xl font-serif mb-4">Our Mission</h3>
              <p className="text-gray-600 leading-relaxed">
                To provide an unmatched hospitality experience by combining
                traditional warmth with modern luxury, ensuring every guest
                leaves with cherished memories.
              </p>
            </div>

            {/* Vision */}
            <div className="p-10 rounded-3xl bg-[#0f7d12] text-white flex flex-col items-center text-center shadow-xl shadow-[#0f7d12]/20 transform md:-translate-y-4">
              <div className="w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center text-white mb-6 animate-pulse">
                <FaLightbulb size={32} />
              </div>
              <h3 className="text-2xl font-serif mb-4">Our Vision</h3>
              <p className="text-white leading-relaxed">
                To be the global benchmark for boutique hospitality, where
                excellence is not an act, but a habit that defines our
                relationship with every guest.
              </p>
            </div>

            {/* Values */}
            <div className="p-10 rounded-3xl bg-[#fffcf9] border border-[#0f7d12] flex flex-col items-center text-center group hover:bg-[#0f7d12]/10 transition-colors duration-300">
              <div className="w-16 h-16 bg-[#0f7d12]/20 rounded-2xl flex items-center justify-center text-[#0f7d12] mb-6 group-hover:rotate-12 transition-transform">
                <FaHeart size={32} />
              </div>
              <h3 className="text-2xl font-serif mb-4">Our Values</h3>
              <p className="text-gray-600 leading-relaxed">
                Integrity, Passion for Excellence, Genuine Care, and Respect for
                Heritage guide every interaction and decision within our
                establishment.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Facilities */}
      <section className="py-15 bg-gray-50 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-serif mb-4">World-Class Facilities</h2>
            <p className="text-gray-500">
              Everything you need for a perfect stay
            </p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              {
                icon: <FaSnowflake />,
                name: "AC Rooms",
                desc: "Climate Controlled",
              },
              { icon: <FaWifi />, name: "Free Wifi", desc: "High Speed Fiber" },
              { icon: <FaParking />, name: "Parking", desc: "Valet Service" },
              {
                icon: <FaUtensils />,
                name: "Dining",
                desc: "24/7 Room Service",
              },
            ].map((facility, i) => (
              <div
                key={i}
                className="bg-white p-8 rounded-2xl text-center shadow-sm hover:shadow-md transition-shadow"
              >
                <div className="text-3xl text-[#0f7d12] mb-4 flex justify-center">
                  {facility.icon}
                </div>
                <h4 className="font-bold text-lg mb-1">{facility.name}</h4>
                <p className="text-gray-400 text-sm">{facility.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Why Choose Us */}
      <section className="py-15 px-4 md:px-8 max-w-7xl mx-auto">
        <div className="flex flex-col lg:flex-row gap-16 items-center">
          <div className="lg:w-1/2">
            <h2 className="text-4xl md:text-5xl font-serif mb-8 leading-tight">
              Why Guests Keep <br />{" "}
              <span className="text-[#0f7d12] italic">Coming Back</span>
            </h2>
            <div className="space-y-8">
              {[
                {
                  title: "Personalized Service",
                  text: "We remember your preferences, from your favorite room to your preferred morning beverage.",
                },
                {
                  title: "Gourmet Excellence",
                  text: "Our kitchen uses only organic, locally sourced ingredients for an authentic taste.",
                },
                {
                  title: "Unbeatable Location",
                  text: "Walking distance to major landmarks yet isolated from the city's hustle.",
                },
              ].map((item, i) => (
                <div key={i} className="flex gap-6">
                  <div className="shrink-0 w-12 h-12 bg-[#0f7d12]/20 rounded-full flex items-center justify-center text-[#0f7d12] font-bold">
                    {i + 1}
                  </div>
                  <div>
                    <h4 className="text-xl font-bold mb-2">{item.title}</h4>
                    <p className="text-gray-600">{item.text}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="lg:w-1/2 relative">
            <div className="grid grid-cols-2 gap-4">
              <img
                src={photo1}
                alt="Hotel Interior"
                className="rounded-2xl mt-8"
              />
              <img
                src={photo2}
                alt="Hotel Interior"
                className="rounded-2xl mb-8"
              />
                
            </div>
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-32 h-32 bg-[#0f7d12] rounded-full flex items-center justify-center text-white text-center p-4 border-8 border-white shadow-xl">
              <span className="font-bold text-sm">Voted Best 2023</span>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Team / Leadership */}
      <section className="py-15 bg-[#1a1a1a] text-white px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <h2 className="text-4xl font-serif mb-4 text-amber-500">
              The Minds Behind HMS
            </h2>
            <div className="w-24 h-1 bg-amber-500 mx-auto"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {[
              {
                name: "Puneet Chhatwal",
                role: "CEO ",
                img: CEO,
                desc: "With over 30 years in luxury hospitality, Puneet's vision built HMS from the ground up.",
              },
              {
                name: "Nayan Seth",
                role: "General Manager",
                img: GM,
                desc: "Nayan ensures the operational excellence and impeccable service standard we are known for.",
              },
              {
                name: "Hemant Oberoi",
                role: "Executive Chef",
                img: Chef,
                desc: "A Michelin-starred veteran, Chef Hemant brings a world of flavor to our signature bistro.",
              },
            ].map((member, i) => (
              <div key={i} className="group">
                <div className="relative overflow-hidden rounded-2xl mb-6 aspect-4/5">
                  <img
                    src={member.img}
                    alt={member.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <h3 className="text-2xl font-serif text-amber-500 mb-1">
                  {member.name}
                </h3>
                <p className="text-sm font-bold tracking-widest uppercase text-gray-400 mb-4">
                  {member.role}
                </p>
                <p className="text-gray-500 leading-relaxed italic">
                  "{member.desc}"
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer CTA */}
      <section className="py-15 bg-amber-500 text-center px-4">
        <h2 className="text-3xl md:text-4xl font-serif text-white mb-8">
          Ready for an Unforgettable Stay?
        </h2>
        <button className="bg-black text-white px-10 py-4 rounded-full font-bold hover:bg-white hover:text-black transition-colors duration-300">
          Book Your Experience
        </button>
      </section>
    </div>
  );
};

export default About;
