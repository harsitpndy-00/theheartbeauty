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
import { FaWhatsapp } from "react-icons/fa";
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
      {/* Top Header: Full Nav on Desktop, Concierge Brand + Quick Actions on Phone/Tablet */}
      <header className="fixed top-0 inset-x-0 z-40 bg-[#FBF7F2]/95 backdrop-blur-md border-b border-[#E8DDD1] shadow-[0_2px_16px_rgba(38,27,22,0.04)]">
        <div className="w-full max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="h-16 lg:h-20 flex items-center justify-between gap-2 sm:gap-4">
            {/* Brand Logo + Title */}
            <NavLink
              to="/"
              className="flex items-center gap-2.5 group min-w-0 active:scale-[0.98] transition-transform"
            >
              <img
                src={Logo}
                alt="The Heart Beauty"
                className="h-10 sm:h-12 lg:h-16 w-auto object-contain shrink-0 transition-transform duration-300 group-hover:scale-105"
              />
              <div className="leading-tight min-w-0">
                <span className="block font-serif text-[17px] sm:text-lg lg:text-xl font-semibold text-[#261B16] tracking-wide truncate">
                  The Heart Beauty
                </span>
                <span className="block text-[9px] sm:text-[10px] uppercase tracking-[2px] sm:tracking-[2.5px] text-[#6B4F3A] truncate">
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
                href="https://wa.me/916387254332"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
                className="w-9 h-9 lg:w-10 lg:h-10 rounded-full border border-[#E8DDD1] bg-white/85 flex items-center justify-center text-[#25A25A] hover:bg-[#25D366] hover:text-white hover:border-[#25D366] active:scale-95 transition-all duration-200"
              >
                <FaWhatsapp className="text-base" />
              </a>

              <a
                href="https://www.instagram.com/_the_heart_beauty_/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="hidden sm:flex w-9 h-9 lg:w-10 lg:h-10 rounded-full border border-[#E8DDD1] bg-white/85 items-center justify-center text-[#4E3727] hover:bg-[#6B4F3A] hover:text-white hover:border-[#6B4F3A] active:scale-95 transition-all duration-200"
              >
                <FiInstagram className="text-base" />
              </a>

              <NavLink
                to="/contact"
                className="salon-btn inline-flex items-center gap-1.5 sm:gap-2 px-3.5 py-2 sm:px-4 lg:px-5 lg:py-2.5 rounded-full bg-[#6B4F3A] hover:bg-[#4E3727] text-white text-xs sm:text-sm font-medium shadow-sm"
              >
                <FiCalendar className="text-xs sm:text-sm" />
                <span className="sm:hidden">Book</span>
                <span className="hidden sm:inline">Book Visit</span>
              </NavLink>
            </div>
          </div>
        </div>
      </header>

      {/* Docked Salon App Bottom Navbar for Phone & Tablet (< lg) */}
      <nav
        aria-label="Mobile Bottom Navigation"
        className="lg:hidden fixed bottom-0 inset-x-0 z-50 bg-[#1E1410]/95 backdrop-blur-xl border-t border-white/10 shadow-[0_-10px_32px_rgba(27,18,14,0.28)] pb-[env(safe-area-inset-bottom)]"
      >
        <div className="max-w-lg mx-auto px-2.5 py-1.5">
          <div className="grid grid-cols-5 gap-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              return (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.end}
                  className={({ isActive }) =>
                    `group relative flex flex-col items-center justify-center gap-1 py-2 px-1 rounded-xl min-w-0 transition-all duration-200 active:scale-95 ${
                      isActive
                        ? "bg-gradient-to-tr from-[#C28A68] to-[#D4A07E] text-white shadow-[0_6px_16px_rgba(194,138,104,0.35)]"
                        : "text-[#E8DDD1]/75 hover:text-white hover:bg-white/5"
                    }`
                  }
                >
                  {({ isActive }) => (
                    <>
                      <Icon
                        className={`text-[18px] shrink-0 transition-transform duration-200 ${
                          isActive ? "scale-110" : "group-hover:scale-105"
                        }`}
                      />
                      <span className="text-[10px] font-medium tracking-wide leading-none truncate max-w-full">
                        {item.label}
                      </span>
                    </>
                  )}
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
