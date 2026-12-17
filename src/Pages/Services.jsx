import React, { useState } from "react";
import { NavLink } from "react-router-dom";
import Navbar from "../Components/Navbar";
import Footer from "../Components/Footer";
import {
  FaCut,
  FaSpa,
  FaPaintBrush,
  FaHandSparkles,
  FaHeart,
  FaLeaf,
  FaArrowRight,
  FaCheck,
} from "react-icons/fa";

const serviceCatalog = [
  {
    category: "Hair",
    icon: FaCut,
    title: "Hair Services",
    subtitle: "Cut, Color & Repair",
    description:
      "Precision haircuts, glossy blowouts, nourishing hair spa rituals, and customized coloring for healthy shine.",
    items: ["Haircut & Styling", "Hair Spa", "Hair Coloring", "Hair Treatment"],
  },
  {
    category: "Skincare",
    icon: FaSpa,
    title: "Facial & Skin Care",
    subtitle: "Glow & Hydration",
    description:
      "Gentle, restorative facials and deep cleansing treatments designed to refresh your skin and awaken natural radiance.",
    items: ["Glow Facial", "Deep Cleansing", "Skin Polishing", "Face Cleanup"],
  },
  {
    category: "Makeup",
    icon: FaPaintBrush,
    title: "Makeup Artistry",
    subtitle: "Party & Event Glam",
    description:
      "Camera-ready, breathable makeup looks tailored to your features for parties, engagements, and celebrations.",
    items: ["Party Makeup", "Engagement Makeup", "HD Makeup", "Event Makeup"],
  },
  {
    category: "Nails",
    icon: FaHandSparkles,
    title: "Nail Care",
    subtitle: "Manicure & Nail Art",
    description:
      "Give your hands and feet a neat, polished finish with soothing spa manicures, pedicures, and custom nail art.",
    items: ["Manicure", "Pedicure", "Nail Art", "Cuticle & Nail Care"],
  },
  {
    category: "Bridal",
    icon: FaHeart,
    title: "Bridal Services",
    subtitle: "Complete Wedding Glow",
    description:
      "Thoughtfully planned pre-bridal skincare and signature wedding day styling so every moment feels unforgettable.",
    items: [
      "Bridal Makeup",
      "Bridal Hair Styling",
      "Bridal Facial",
      "Pre-Bridal Care",
    ],
  },
  {
    category: "Spa",
    icon: FaLeaf,
    title: "Spa & Wellness",
    subtitle: "Rest & Relaxation",
    description:
      "Unwind body and mind with calming aromatherapy, relaxing head massages, and rejuvenating body care.",
    items: [
      "Body Spa",
      "Relaxation Massage",
      "Head Massage",
      "Nourishing Body Care",
    ],
  },
];

const categories = ["All", "Hair", "Skincare", "Makeup", "Nails", "Bridal", "Spa"];

const Services = () => {
  const [activeCategory, setActiveCategory] = useState("All");

  const filteredServices =
    activeCategory === "All"
      ? serviceCatalog
      : serviceCatalog.filter((item) => item.category === activeCategory);

  return (
    <>
      <Navbar />

      <main className="w-full bg-[#FBF7F2] pt-16 lg:pt-20 overflow-x-hidden">
        {/* Hero */}
        <section className="w-full py-10 sm:py-16 lg:py-20 px-5 sm:px-6 bg-[#F3EAE0]/70 border-b border-[#E8DDD1]">
          <div className="max-w-[900px] mx-auto text-center">
            <p className="text-xs sm:text-sm tracking-[3.5px] uppercase text-[#6B4F3A] font-semibold">
              Our Menu
            </p>
            <h1 className="mt-2.5 text-4xl sm:text-5xl lg:text-6xl font-serif font-semibold text-[#261B16] leading-tight">
              Beauty Care Made For You
            </h1>
            <p className="mt-4 max-w-[640px] mx-auto text-sm sm:text-base text-[#5E4B40] leading-relaxed">
              From everyday self-care to milestone celebrations, explore
              personalized salon treatments crafted around your comfort.
            </p>

            {/* Category Filter Pills */}
            <div className="mt-8 flex items-center justify-start sm:justify-center gap-2 overflow-x-auto no-scrollbar pb-1">
              {categories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setActiveCategory(cat)}
                  className={`shrink-0 px-4 py-2 rounded-full text-xs sm:text-sm font-medium active:scale-95 transition-all duration-200 cursor-pointer ${
                    activeCategory === cat
                      ? "bg-[#261B16] text-white shadow-sm"
                      : "bg-white text-[#4E3727] border border-[#E8DDD1] hover:border-[#6B4F3A]"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* Services Grid */}
        <section className="w-full py-10 sm:py-16 lg:py-20 px-5 sm:px-6">
          <div className="max-w-[1240px] mx-auto">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
              {filteredServices.map((service) => {
                const Icon = service.icon;
                return (
                  <div
                    key={service.title}
                    className="salon-card group bg-white p-5 sm:p-7 rounded-2xl border border-[#E8DDD1] flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-start justify-between gap-4">
                        <div className="w-12 h-12 rounded-2xl bg-[#F3EAE0] text-[#6B4F3A] group-hover:bg-[#6B4F3A] group-hover:text-white group-hover:scale-110 group-hover:-rotate-3 flex items-center justify-center text-xl transition-all duration-300">
                          <Icon />
                        </div>
                        <span className="px-3 py-1 rounded-full bg-[#FBF7F2] border border-[#E8DDD1] text-[11px] font-medium text-[#6B4F3A]">
                          {service.subtitle}
                        </span>
                      </div>

                      <h2 className="mt-5 text-2xl font-serif font-semibold text-[#261B16]">
                        {service.title}
                      </h2>

                      <p className="mt-2.5 text-sm text-[#5E4B40] leading-relaxed">
                        {service.description}
                      </p>

                      <ul className="mt-5 pt-4 border-t border-[#F3EAE0] space-y-2">
                        {service.items.map((item) => (
                          <li
                            key={item}
                            className="flex items-center gap-2.5 text-sm text-[#3B2A20]"
                          >
                            <span className="w-5 h-5 rounded-full bg-[#F3EAE0] text-[#6B4F3A] flex items-center justify-center text-[10px] shrink-0">
                              <FaCheck />
                            </span>
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mt-6 pt-4 border-t border-[#F3EAE0]">
                      <NavLink
                        to="/contact"
                        state={{ selectedService: service.title }}
                        className="inline-flex items-center justify-between w-full px-4 py-3 rounded-xl bg-[#FBF7F2] hover:bg-[#6B4F3A] text-[#261B16] hover:text-white text-sm font-medium active:scale-[0.98] transition-all duration-200"
                      >
                        <span>Book {service.title}</span>
                        <FaArrowRight className="text-xs transition-transform duration-200 group-hover:translate-x-1" />
                      </NavLink>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* CTA Banner */}
        <section className="w-full py-14 sm:py-16 px-4 sm:px-6 bg-[#261B16] text-white">
          <div className="max-w-[820px] mx-auto text-center">
            <p className="text-xs sm:text-sm tracking-[3.5px] uppercase text-[#C28A68] font-semibold">
              Book Your Visit
            </p>
            <h2 className="mt-2.5 text-3xl sm:text-4xl lg:text-5xl font-serif font-semibold">
              Ready To Feel Beautiful?
            </h2>
            <p className="mt-3.5 text-sm sm:text-base text-[#D6C8BC] max-w-lg mx-auto leading-relaxed">
              Not sure which treatment fits best? Reach out and our stylists
              will help plan your personalized session.
            </p>

            <div className="mt-7 flex flex-col sm:flex-row justify-center gap-3">
              <NavLink
                to="/contact"
                className="salon-btn px-7 py-3.5 rounded-full bg-[#C28A68] hover:bg-[#b07958] text-white text-sm font-semibold"
              >
                Schedule Appointment
              </NavLink>
              <a
                href="tel:+916387254332"
                className="salon-btn px-7 py-3.5 rounded-full border border-white/25 hover:bg-white/10 text-white text-sm font-medium"
              >
                Call Studio
              </a>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
};

export default Services;
