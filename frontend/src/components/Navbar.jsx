import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { CiMenuBurger, CiCirclePlus } from "react-icons/ci";
import { useAuth } from "../context/AuthContext";

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    navigate("/login");
  };

  const navLinks = [
    { name: "Home", to: "/" },
    { name: "About", to: "/about" },
    { name: "Rooms", to: "/rooms" },
    { name: "Restaurant", to: "/restaurant" },
    { name: "Gallery", to: "/gallery" },
    { name: "Contact", to: "/contact" },
  ];

  if (user) {
    const isAdmin = ['super_admin', 'hotel_admin', 'restaurant_admin', 'admin'].includes(user?.role);
    navLinks.push({ 
      name: "Dashboard", 
      to: isAdmin ? "/admin/dashboard" : "/dashboard",
      target: isAdmin ? "_blank" : undefined
    });
  }

  return (
    <div className="text-sm text-white w-full z-50 sticky top-0">
      {/* Top Banner */}
      <div className="text-center font-medium py-2 bg-linear-to-r from-violet-500 via-[#9938CA] to-[#E0724A]">
        <p>
          Exclusive Price Drop! Hurry,{" "}
          <span className="underline underline-offset-2">Offer Ends Soon!</span>
        </p>
      </div>

      {/* Main Navbar */}
      <nav className="relative h-20 flex items-center justify-between px-6 md:px-10 lg:px-24 xl:px-32 bg-zinc-50 text-gray-900 transition-all shadow-sm">
        <div className="flex items-center shrink-0">
          <Link to="/">
            <img src="/HR_logo.png" alt="HRM Logo" className="h-20 lg:h-20 w-auto" />
          </Link>
        </div>

        {/* Desktop/Tablet Menu */}
        <ul className="hidden md:flex items-center md:space-x-4 lg:space-x-8">
          {navLinks.map((link) => (
            <li key={link.name}>
              <Link 
                to={link.to} 
                target={link.target}
                className="hover:text-violet-600 transition-colors font-medium whitespace-nowrap"
              >
                {link.name}
              </Link>
            </li>
          ))}
        </ul>

        {/* Desktop/Tablet Login/Logout Button */}
        <div className="hidden md:block shrink-0">
          {user ? (
            <button 
              onClick={handleLogout}
              className="bg-rose-600 hover:bg-rose-700 text-white md:px-5 lg:px-8 py-2.5 rounded-full font-bold active:scale-95 transition-all shadow-md shadow-rose-100 whitespace-nowrap"
            >
              Logout
            </button>
          ) : (
            <Link to="/login">
              <button className="bg-violet-600 hover:bg-violet-700 text-white md:px-5 lg:px-8 py-2.5 rounded-full font-bold active:scale-95 transition-all shadow-md shadow-violet-100 whitespace-nowrap">
                Login
              </button>
            </Link>
          )}
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden text-gray-900 p-2 focus:outline-none"
          aria-label="Toggle Menu"
        >
          {isOpen ? (
            <CiCirclePlus size={32} className="rotate-45 text-amber-600" />
          ) : (
            <CiMenuBurger size={28} />
          )}
        </button>

        {/* Mobile Menu Overlay */}
        <div 
          className={`absolute top-full left-0 w-full bg-white shadow-xl border-t border-zinc-100 p-8 transition-all duration-300 md:hidden ${
            isOpen ? "opacity-100 translate-y-0 pointer-events-auto" : "opacity-0 -translate-y-4 pointer-events-none"
          }`}
        >
          <ul className="flex flex-col space-y-6">
            {navLinks.map((link) => (
              <li key={link.name}>
                <Link 
                  to={link.to} 
                  target={link.target}
                  onClick={() => setIsOpen(false)}
                  className="text-xl font-semibold text-gray-800 hover:text-amber-600 block transition-colors"
                >
                  {link.name}
                </Link>
              </li>
            ))}
            <li className="pt-4">
              {user ? (
                <button 
                  onClick={() => { setIsOpen(false); handleLogout(); }}
                  className="w-full bg-rose-600 text-white py-4 rounded-2xl font-bold shadow-lg shadow-rose-100 active:scale-95 transition-all"
                >
                  Logout
                </button>
              ) : (
                <Link to="/login" onClick={() => setIsOpen(false)}>
                  <button className="w-full bg-amber-600 text-white py-4 rounded-2xl font-bold shadow-lg shadow-amber-100 active:scale-95 transition-all">
                    Login / Register
                  </button>
                </Link>
              )}
            </li>
          </ul>
        </div>
      </nav>
    </div>
  );
}

export default Navbar;
