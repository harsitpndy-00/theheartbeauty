import { NavLink } from "react-router-dom";
import {
  FiHome,
  FiHeart,
  FiScissors,
  FiImage,
  FiPhone,
  FiInstagram,
  FiCalendar,
} from "react-icons/fi";
import Logo from "../assets/logo.png";

const navItems = [
  { to: "/", label: "Home", icon: FiHome, end: true },
  { to: "/about", label: "About", icon: FiHeart },
  { to: "/services", label: "Services", icon: FiScissors },
  { to: "/gallery", label: "Gallery", icon: FiImage },
  { to: "/contact", label: "Contact", icon: FiPhone },
];

const Navbar = () => {
  return (
    <>
      {/* Top Header: Full Nav on Desktop, Clean Brand + Action Bar on Phone/Tablet */}
      <header className="fixed top-0 inset-x-0 z-40 bg-[#FBF7F2]/95 backdrop-blur-md border-b border-[#E8DDD1]">
        <div className="w-full max-w-[1320px] mx-auto px-3 sm:px-6 lg:px-8">
          <div className="h-16 lg:h-20 flex items-center justify-between gap-2 sm:gap-4">
            {/* Brand Logo + Title */}
            <NavLink
              to="/"
              className="flex items-center gap-2 sm:gap-2.5 group min-w-0"
            >
              <img
                src={Logo}
                alt="The Heart Beauty"
                className="h-10 sm:h-12 lg:h-16 w-auto object-contain shrink-0 transition-transform duration-300 group-hover:scale-105"
              />
              <div className="leading-tight min-w-0">
                <span className="block font-serif text-base sm:text-lg lg:text-xl font-semibold text-[#261B16] tracking-wide truncate">
                  The Heart Beauty
                </span>
                <span className="hidden sm:block text-[10px] uppercase tracking-[2.5px] text-[#6B4F3A]">
                  Salon &amp; Studio
                </span>
              </div>
            </NavLink>

            {/* Desktop Navigation */}
            <nav
              aria-label="Primary Navigation"
              className="hidden lg:flex items-center gap-2"
            >
              {navItems.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.end}
                  className={({ isActive }) =>
                    `relative px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 ${
                      isActive
                        ? "bg-[#261B16] text-[#FBF7F2] shadow-sm"
                        : "text-[#4E3727] hover:text-[#261B16] hover:bg-[#F3EAE0]"
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              ))}
            </nav>

            {/* Right Actions */}
            <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
              <a
                href="https://www.instagram.com/_the_heart_beauty_/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="w-8 h-8 sm:w-9 sm:h-9 lg:w-10 lg:h-10 rounded-full border border-[#E8DDD1] bg-white/80 flex items-center justify-center text-[#4E3727] hover:bg-[#6B4F3A] hover:text-white hover:border-[#6B4F3A] transition-all duration-200"
              >
                <FiInstagram className="text-sm sm:text-base" />
              </a>

              <NavLink
                to="/contact"
                className="inline-flex items-center gap-1.5 sm:gap-2 px-3 py-1.5 sm:px-4 sm:py-2 lg:px-5 lg:py-2.5 rounded-full bg-[#6B4F3A] hover:bg-[#4E3727] text-white text-xs sm:text-sm font-medium shadow-sm transition-all duration-200 hover:shadow-md"
              >
                <FiCalendar className="text-xs sm:text-sm" />
                <span className="sm:hidden">Book</span>
                <span className="hidden sm:inline">Book Visit</span>
              </NavLink>
            </div>
          </div>
        </div>
      </header>

      {/* Docked Bottom Navbar for Phone & Tablet (< lg) */}
      <nav
        aria-label="Mobile Bottom Navigation"
        className="lg:hidden fixed bottom-0 inset-x-0 z-50 bg-[#261B16]/95 backdrop-blur-xl border-t border-white/10 shadow-[0_-8px_28px_rgba(27,18,14,0.22)] pb-[env(safe-area-inset-bottom)]"
      >
        <div className="max-w-lg mx-auto px-2 py-1.5">
          <div className="grid grid-cols-5 gap-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              return (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.end}
                  className={({ isActive }) =>
                    `relative flex flex-col items-center justify-center gap-1 py-2 px-1 rounded-xl min-w-0 transition-all duration-200 ${
                      isActive
                        ? "bg-[#C28A68] text-white shadow-sm"
                        : "text-[#E8DDD1]/80 hover:text-white active:bg-white/10"
                    }`
                  }
                >
                  <Icon className="text-[18px] shrink-0" />
                  <span className="text-[10px] font-medium tracking-wide leading-none truncate max-w-full">
                    {item.label}
                  </span>
                </NavLink>
              );
            })}
          </div>
        </div>
      </nav>
    </>
  );
};

export default Navbar;
