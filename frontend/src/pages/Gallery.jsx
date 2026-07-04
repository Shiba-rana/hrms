import { useState, useEffect } from "react";
import { FaPlay, FaImage, FaTimes } from "react-icons/fa";
import about_img from "../assets/about/about_img.avif";
import API from "../utils/api";

const Gallery = () => {
  const [filter, setFilter] = useState("All");
  const [selectedItem, setSelectedItem] = useState(null);
  const [galleryItems, setGalleryItems] = useState([]);
  const [loading, setLoading] = useState(true);

  const categories = ["All", "Hotel", "Room", "Restaurant", "Food", "Events"];

  useEffect(() => {
    const fetchGallery = async () => {
      setLoading(true);
      try {
        const response = await API.get("/cms/gallery");
        if (response.data.success && response.data.data) {
          const serverUrl = import.meta.env.VITE_API_URL ? import.meta.env.VITE_API_URL.replace('/api', '') : 'http://localhost:3005';
          const formattedData = response.data.data.map(item => ({
            ...item,
            category: item.category ? item.category.charAt(0).toUpperCase() + item.category.slice(1) : "Hotel",
            mediaType: item.mediaType ? item.mediaType.charAt(0).toUpperCase() + item.mediaType.slice(1) : "Photo",
            image: item.image.startsWith('http') || item.image.startsWith('/') ? item.image : `${serverUrl}/${item.image.replace(/\\/g, '/').replace(/^src\//, '')}`
          }));
          setGalleryItems(formattedData);
        }
      } catch (error) {
        console.error("Error fetching gallery:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchGallery();
  }, []);

  const filteredItems = filter === "All" 
    ? galleryItems 
    : galleryItems.filter(item => item.category === filter);

  return (
    <div className="bg-[#fffcf9] text-gray-900 min-h-screen font-sans pb-20">
      {/* Hero Section */}
      <section className="relative h-[40vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src={about_img}
            alt="Gallery Hero"
            className="w-full h-full object-cover brightness-[0.8]"
          />
          <div className="absolute inset-0 bg-linear-to-b from-black/60 via-transparent to-black/80"></div>
        </div>

        <div className="relative z-10 text-center px-4">
          <span className="text-[#0f7d12] font-semibold tracking-[0.3em] uppercase text-sm mb-4 block animate-fade-in">
            Visual Journey
          </span>
          <h1 className="text-4xl md:text-6xl font-serif text-white mb-6 drop-shadow-lg italic">
            Our Gallery
          </h1>
          <div className="w-24 h-1 bg-[#0f7d12] mx-auto"></div>
        </div>
      </section>

      {/* Filter Section */}
      <section className="py-5 px-2 sticky top-16 bg-[#fffcf9]/80 backdrop-blur-md z-30 shadow-sm">
        <div className="max-w-7xl mx-auto flex flex-wrap justify-center gap-4">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`px-8 py-2 rounded-full font-medium transition-all duration-300 border ${
                filter === cat
                  ? "bg-[#0f7d12] text-white border-[#0f7d12] shadow-lg shadow-[#0f7d12]/20"
                  : "bg-white text-[#0f7d12] border-[#0f7d12] hover:border-[#0f7d12] hover:text-[#0f7d12]"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </section>

      {/* Gallery Grid */}
      <section className="max-w-7xl mx-auto px-4 md:px-8 mt-12">
        {loading ? (
          <div className="flex justify-center items-center h-64">
            <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-[#0f7d12]"></div>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredItems.map((item) => (
              <div
                key={item._id}
                className="group relative overflow-hidden rounded-3xl shadow-md bg-white cursor-pointer"
                onClick={() => setSelectedItem(item)}
              >
                <div className="aspect-video relative">
                  {item.mediaType === "Video" ? (
                    <div className="w-full h-full bg-black flex items-center justify-center">
                      <video 
                        src={item.image} 
                        className="w-full h-full object-cover opacity-60"
                        muted
                        loop
                        onMouseOver={(e) => e.target.play()}
                        onMouseOut={(e) => {e.target.pause(); e.target.currentTime = 0;}}
                      />
                      <div className="absolute inset-0 flex items-center justify-center">
                        <div className="w-16 h-16 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center text-white border border-white/30 group-hover:scale-110 transition-transform">
                          <FaPlay size={24} />
                        </div>
                      </div>
                    </div>
                  ) : (
                    <img
                      src={item.image}
                      alt={item.caption}
                      className="w-full h-full object-cover "
                    />
                  )}
                  
                  {/* Overlay */}
                  <div className="absolute inset-0 bg-linear-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 p-6 flex flex-col justify-end">
                    <span className="text-[#0f7d12] text-xs font-bold tracking-widest uppercase mb-1">
                      {item.category}
                    </span>
                    <h3 className="text-white text-xl font-serif mb-2">{item.caption}</h3>
                    <div className="flex items-center gap-2 text-gray-300 text-sm">
                      {item.mediaType === "Video" ? <FaPlay size={12} /> : <FaImage size={12} />}
                      <span>View {item.mediaType}</span>
                    </div>
                  </div>

                  {/* Category Tag (Static) */}
                  <div className="absolute top-4 left-4 bg-white/10 backdrop-blur-md px-3 py-1 rounded-full text-[10px] text-white border border-white/20 uppercase tracking-widest font-bold">
                    {item.category}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {!loading && filteredItems.length === 0 && (
          <div className="text-center py-24">
            <div className="text-6xl text-gray-200 mb-4 flex justify-center">
              <FaImage />
            </div>
            <h3 className="text-2xl font-serif text-gray-400 italic">No items found in this category</h3>
          </div>
        )}
      </section>

      {/* Lightbox Modal */}
      {selectedItem && (
        <div className="fixed inset-0 z-100 flex items-center justify-center p-4 bg-black/95 backdrop-blur-xl transition-all duration-500">
          <button 
            onClick={() => setSelectedItem(null)}
            className="absolute top-8 right-8 text-white/50 hover:text-white transition-colors z-110"
          >
            <FaTimes size={32} />
          </button>

          <div className="max-w-6xl w-full relative animate-scale-up">
            <div className="rounded-3xl overflow-hidden shadow-2xl bg-[#1a1a1a]">
              {selectedItem.mediaType === "Video" ? (
                <video 
                  src={selectedItem.image} 
                  controls 
                  autoPlay 
                  className="w-full h-auto max-h-[80vh] object-contain"
                />
              ) : (
                <img 
                  src={selectedItem.image} 
                  alt={selectedItem.caption} 
                  className="w-full h-auto max-h-[80vh] object-contain"
                />
              )}
              <div className="p-8 text-center bg-linear-to-t from-black to-transparent">
                <span className="text-[#0f7d12] text-sm font-bold tracking-[0.2em] uppercase mb-2 block">
                  {selectedItem.category}
                </span>
                <h2 className="text-white text-3xl font-serif italic">{selectedItem.caption}</h2>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Dynamic Content Note (Hidden for users, info for developer) */}
      <div className="hidden">
        This gallery is designed to fetch content from the backend /api/cms/gallery.
        Admins can add photos and videos through the dashboard.
      </div>
    </div>
  );
};

export default Gallery;
