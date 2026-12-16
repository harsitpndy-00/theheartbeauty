import { NavLink } from "react-router-dom";
import {
  FiInstagram,
  FiFacebook,
  FiYoutube,
  FiMapPin,
  FiPhone,
  FiMail,
  FiClock,
  FiArrowUpRight,
} from "react-icons/fi";
import Logo from "../assets/logo.png";

const Footer = () => {
  return (
    <footer className="w-full bg-[#1B120E] text-[#FBF7F2] border-t border-white/10">
      <div className="w-full max-w-[1280px] mx-auto px-5 sm:px-6 lg:px-8 pt-12 pb-8 sm:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-9 lg:gap-8">
          {/* Brand */}
          <div className="lg:col-span-4 text-center sm:text-left">
            <div className="inline-flex sm:flex items-center gap-3">
              <div className="bg-[#FBF7F2] rounded-xl p-1.5 w-11 h-11 sm:w-12 sm:h-12 flex items-center justify-center shrink-0">
                <img
                  src={Logo}
                  alt="The Heart Beauty"
                  className="w-full h-full object-contain"
                />
              </div>
              <div className="text-left">
                <h2 className="text-xl sm:text-2xl font-serif font-semibold tracking-wide text-white">
                  The Heart Beauty
                </h2>
                <p className="text-[10px] sm:text-[11px] uppercase tracking-[2.5px] sm:tracking-[3px] text-[#C28A68]">
                  Salon &amp; Skincare Studio
                </p>
              </div>
            </div>

            <p className="mt-4 text-xs sm:text-sm text-[#D6C8BC] leading-relaxed max-w-sm mx-auto sm:mx-0">
              Discover calm luxury, personalized care, and timeless beauty
              treatments crafted to make you feel effortlessly confident.
            </p>

            <div className="flex items-center justify-center sm:justify-start gap-3 mt-5 sm:mt-6">
              <a
                href="https://www.instagram.com/_the_heart_beauty_/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-white/10 flex items-center justify-center text-[#FBF7F2] hover:bg-[#C28A68] transition-all duration-200"
              >
                <FiInstagram />
              </a>
              <a
                href="https://www.instagram.com/_the_heart_beauty_/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-white/10 flex items-center justify-center text-[#FBF7F2] hover:bg-[#C28A68] transition-all duration-200"
              >
                <FiFacebook />
              </a>
              <a
                href="https://www.instagram.com/_the_heart_beauty_/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="YouTube"
                className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-white/10 flex items-center justify-center text-[#FBF7F2] hover:bg-[#C28A68] transition-all duration-200"
              >
                <FiYoutube />
              </a>
            </div>
          </div>

          {/* Explore & Signature Care — Clean 2-column side-by-side layout on Phone */}
          <div className="lg:col-span-5 grid grid-cols-2 gap-6 sm:gap-8 pt-6 border-t border-white/10 lg:pt-0 lg:border-t-0">
            {/* Quick Links */}
            <div>
              <h3 className="text-xs sm:text-sm uppercase tracking-[2.5px] text-[#C28A68] font-semibold">
                Explore
              </h3>
              <ul className="mt-3.5 sm:mt-4 space-y-2.5">
                {[
                  { label: "Home", to: "/" },
                  { label: "About Us", to: "/about" },
                  { label: "Services", to: "/services" },
                  { label: "Gallery", to: "/gallery" },
                  { label: "Contact", to: "/contact" },
                ].map((link) => (
                  <li key={link.to}>
                    <NavLink
                      to={link.to}
                      className="inline-flex items-center gap-1 text-xs sm:text-sm text-[#D6C8BC] hover:text-white transition-colors"
                    >
                      <span>{link.label}</span>
                    </NavLink>
                  </li>
                ))}
              </ul>
            </div>

            {/* Services */}
            <div>
              <h3 className="text-xs sm:text-sm uppercase tracking-[2.5px] text-[#C28A68] font-semibold">
                Signature Care
              </h3>
              <ul className="mt-3.5 sm:mt-4 space-y-2.5">
                {[
                  "Hair Styling & Spa",
                  "Facial & Skincare",
                  "Bridal Makeup",
                  "Nail Care & Art",
                  "Spa & Wellness",
                ].map((service) => (
                  <li key={service}>
                    <NavLink
                      to="/services"
                      className="inline-flex items-center gap-1 text-xs sm:text-sm text-[#D6C8BC] hover:text-white transition-colors group"
                    >
                      <span>{service}</span>
                      <FiArrowUpRight className="hidden sm:inline opacity-0 group-hover:opacity-100 transition-opacity text-xs text-[#C28A68]" />
                    </NavLink>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Visit Studio — Card-styled on phone for easy readability & tapping */}
          <div className="lg:col-span-3 rounded-2xl bg-white/5 border border-white/10 p-5 lg:p-0 lg:bg-transparent lg:border-0">
            <div className="flex items-center justify-between gap-2">
              <h3 className="text-xs sm:text-sm uppercase tracking-[2.5px] text-[#C28A68] font-semibold">
                Visit Studio
              </h3>
              <span className="px-2.5 py-0.5 rounded-full bg-[#C28A68]/20 border border-[#C28A68]/40 text-[10px] font-semibold text-[#E6B89C] tracking-wider">
                10 AM – 8 PM
              </span>
            </div>

            <div className="mt-4 space-y-3 text-xs sm:text-sm text-[#D6C8BC]">
              <div className="flex items-start gap-2.5">
                <FiMapPin className="mt-0.5 shrink-0 text-[#C28A68]" />
                <span className="leading-relaxed">
                  Ganesh Square, F 15–16, 500 Quarter Rd, Ankleshwar GIDC,
                  Gujarat 393002
                </span>
              </div>
              <a
                href="tel:+916387254332"
                className="flex items-center gap-2.5 hover:text-white transition-colors"
              >
                <FiPhone className="shrink-0 text-[#C28A68]" />
                <span>+91 63872 54332</span>
              </a>
              <a
                href="mailto:hello@theheartbeauty.com"
                className="flex items-center gap-2.5 hover:text-white transition-colors break-all"
              >
                <FiMail className="shrink-0 text-[#C28A68]" />
                <span>hello@theheartbeauty.com</span>
              </a>
              <div className="flex items-center gap-2.5">
                <FiClock className="shrink-0 text-[#C28A68]" />
                <span>Mon – Sun: 10:00 AM – 8:00 PM</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Copyright Bar — extra bottom padding on mobile/tablet so fixed bottom navbar never covers it */}
      <div className="border-t border-white/10">
        <div className="w-full max-w-[1280px] mx-auto px-5 sm:px-6 lg:px-8 pt-5 pb-24 lg:pb-6 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs sm:text-sm text-[#9E8E82] text-center sm:text-left">
          <p>© 2026 The Heart Beauty. All Rights Reserved.</p>
          <p>
            Designed &amp; Developed by{" "}
            <span className="text-[#FBF7F2] font-medium">Ayush Tiwari</span>
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
