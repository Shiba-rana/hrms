import 'react';
import { Link } from 'react-router-dom';

const PopularFood = () => {
  const foods = [
    {
      id: 1,
      name: "Palak Paneer",
      category: "Main Course",
      image: "https://static.toiimg.com/thumb/53093667.cms?imgsize=325892&width=800&height=800"
    },
    {
      id: 2,
      name: "Truffle Mushroom Risotto",
      category: "Pasta / Italian",
      image: "https://cravingcalifornia.com/wp-content/uploads/2024/10/Truffle-Mushroom-Risotto-copy.jpg"
    },
    {
      id: 3,
      name: "Exotic Fruit Platter",
      category: "Dessert / Fresh",
      image: "https://www.melissas.com/cdn/shop/articles/20250225194805-tropical-20fruit-20platter_800x800.jpg?v=1757364610"
    }
  ];

  return (
    <section className="py-15 px-6 lg:px-24 bg-zinc-50 font-geist">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Gourmet <span className="text-[#E0724A]">Selection</span></h2>
            <p className="text-gray-500 max-w-xl">A taste of excellence in every bite. Discover our most loved dishes prepared by world-renowned chefs.</p>
          </div>
          <Link to="/restaurant" className="text-[#E0724A] font-semibold hover:underline flex items-center gap-2 transition-all hover:translate-x-1">
            Explore Full Menu
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {foods.map((food) => (
            <div key={food.id} className="group bg-white rounded-3xl overflow-hidden border border-zinc-100 shadow-md">
              <div className="relative h-64 overflow-hidden">
                <img src={food.image} alt={food.name} className="w-full h-full object-cover " />
                <div className="absolute inset-0 bg-linear-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-8">
                  <Link to="/bookTable" className="w-full py-3 bg-white text-gray-900 rounded-xl font-bold text-center">
                    Order Now
                  </Link>
                </div>
              </div>
              <div className="p-8">
                <p className="text-[#E0724A] text-sm font-bold uppercase tracking-wider mb-2">{food.category}</p>
                <h3 className="text-2xl font-bold text-gray-900">{food.name}</h3>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PopularFood;
