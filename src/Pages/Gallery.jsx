import React, { useState, useEffect, useCallback } from "react";
import Navbar from "../Components/Navbar";
import Footer from "../Components/Footer";
import {
  FaInstagram,
  FaHeart,
  FaTimes,
  FaChevronLeft,
  FaChevronRight,
  FaExpandAlt,
} from "react-icons/fa";

import GalleryImg1 from "../images/G1.jpg";
import GalleryImg2 from "../images/G2.jpg";
import GalleryImg3 from "../images/G3.jpg";
import GalleryImg4 from "../images/G4.jpg";
import GalleryImg5 from "../images/G5.jpg";
import GalleryImg6 from "../images/Hair-Service-2.jpg";
import GalleryImg7 from "../images/Hair-services.jpg";
import GalleryImg8 from "../images/HomeAbout.webp";

const galleryImages = [
  { image: GalleryImg1, title: "Hair Styling", category: "Hair" },
  { image: GalleryImg2, title: "Beauty Care", category: "Skincare & Nails" },
  { image: GalleryImg3, title: "Soft Glam Makeup", category: "Makeup" },
  { image: GalleryImg4, title: "Bridal Look", category: "Bridal" },
  { image: GalleryImg5, title: "Skin Radiance", category: "Skincare & Nails" },
  { image: GalleryImg6, title: "Nail Artistry", category: "Skincare & Nails" },
  { image: GalleryImg7, title: "Salon Experience", category: "Hair" },
  { image: GalleryImg8, title: "Bridal Beauty", category: "Bridal" },
];

const categories = ["All", "Hair", "Makeup", "Bridal", "Skincare & Nails"];

const Gallery = () => {
  const [activeCategory, setActiveCategory] = useState("All");
  const [lightboxIndex, setLightboxIndex] = useState(null);

  const visibleImages =
    activeCategory === "All"
      ? galleryImages
      : galleryImages.filter((item) => item.category === activeCategory);

  const closeLightbox = useCallback(() => setLightboxIndex(null), []);

  const showPrev = useCallback(() => {
    setLightboxIndex((prev) =>
      prev === null ? null : (prev - 1 + visibleImages.length) % visibleImages.length
    );
  }, [visibleImages.length]);

  const showNext = useCallback(() => {
    setLightboxIndex((prev) =>
      prev === null ? null : (prev + 1) % visibleImages.length
    );
  }, [visibleImages.length]);

  useEffect(() => {
    if (lightboxIndex === null) return;
    const handleKey = (e) => {
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowLeft") showPrev();
      if (e.key === "ArrowRight") showNext();
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [lightboxIndex, closeLightbox, showPrev, showNext]);

  const activePhoto = lightboxIndex !== null ? visibleImages[lightboxIndex] : null;

  return (
    <>
      <Navbar />

      <main className="w-full bg-[#FBF7F2] pt-16 lg:pt-20 overflow-x-hidden">
        {/* Hero */}
        <section className="w-full py-12 sm:py-16 lg:py-20 px-4 sm:px-6 bg-[#F3EAE0]/70 border-b border-[#E8DDD1]">
          <div className="max-w-[900px] mx-auto text-center">
            <p className="text-xs sm:text-sm tracking-[3.5px] uppercase text-[#6B4F3A] font-semibold">
              Our Portfolio
            </p>

            <h1 className="mt-2.5 text-4xl sm:text-5xl lg:text-6xl font-serif font-semibold text-[#261B16] leading-tight">
              A Glimpse of Beauty
            </h1>

            <p className="mt-4 max-w-[640px] mx-auto text-sm sm:text-base text-[#5E4B40] leading-relaxed">
              Explore our transformations, bridal finishes, and quiet studio
              moments at The Heart Beauty. Tap any photo to view full screen.
            </p>

            {/* Filter Chips */}
            <div className="mt-8 flex items-center justify-start sm:justify-center gap-2 overflow-x-auto no-scrollbar pb-1">
              {categories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => {
                    setActiveCategory(cat);
                    setLightboxIndex(null);
                  }}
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

        {/* Gallery Grid */}
        <section className="w-full py-10 sm:py-16 lg:py-20 px-5 sm:px-6">
          <div className="max-w-[1240px] mx-auto">
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3.5 sm:gap-5">
              {visibleImages.map((item, index) => (
                <button
                  key={`${item.title}-${index}`}
                  type="button"
                  onClick={() => setLightboxIndex(index)}
                  className="salon-card group relative overflow-hidden rounded-2xl bg-[#F3EAE0] border border-[#E8DDD1] aspect-[3/4] text-left cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#6B4F3A]"
                >
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />

                  <div className="absolute top-3 right-3 w-8 h-8 rounded-full bg-black/35 backdrop-blur-sm text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-200 text-xs">
                    <FaExpandAlt />
                  </div>

                  <div className="absolute inset-0 bg-gradient-to-t from-[#1B120E]/80 via-transparent to-transparent opacity-85 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity duration-300 flex items-end">
                    <div className="w-full p-3.5 sm:p-5 flex items-end justify-between gap-2">
                      <div>
                        <span className="block text-[10px] uppercase tracking-[2px] text-[#E6B89C] font-semibold">
                          {item.category}
                        </span>
                        <h2 className="text-white font-serif text-base sm:text-xl leading-tight mt-0.5">
                          {item.title}
                        </h2>
                      </div>
                      <span className="w-8 h-8 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center text-white shrink-0">
                        <FaHeart className="text-xs" />
                      </span>
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* Instagram CTA */}
        <section className="w-full py-14 sm:py-16 px-4 sm:px-6 bg-[#261B16] text-white">
          <div className="max-w-[780px] mx-auto text-center">
            <div className="mx-auto w-14 h-14 rounded-2xl bg-[#C28A68] text-white flex items-center justify-center text-2xl shadow-md">
              <FaInstagram />
            </div>

            <h2 className="mt-5 text-3xl sm:text-4xl lg:text-5xl font-serif font-semibold">
              Follow Our Beauty Journey
            </h2>

            <p className="mt-3.5 text-sm sm:text-base text-[#D6C8BC] leading-relaxed max-w-lg mx-auto">
              Stay connected on Instagram for daily salon looks, bridal
              inspiration, skincare tips, and studio updates.
            </p>

            <a
              href="https://www.instagram.com/_the_heart_beauty_/"
              target="_blank"
              rel="noopener noreferrer"
              className="salon-btn inline-flex items-center gap-2 mt-7 px-7 py-3.5 rounded-full bg-white text-[#261B16] hover:bg-[#F3EAE0] text-sm font-semibold"
            >
              <FaInstagram />
              <span>Follow @_the_heart_beauty_</span>
            </a>
          </div>
        </section>
      </main>

      {/* Lightbox Modal */}
      {activePhoto && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activePhoto.title}
          onClick={closeLightbox}
          className="fixed inset-0 z-[60] bg-[#1B120E]/90 backdrop-blur-md flex items-center justify-center p-4 sm:p-6"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-w-2xl w-full bg-[#261B16] rounded-3xl overflow-hidden border border-white/15 shadow-2xl"
          >
            <button
              type="button"
              onClick={closeLightbox}
              aria-label="Close preview"
              className="absolute top-3 right-3 z-10 w-10 h-10 rounded-full bg-black/50 hover:bg-black/75 text-white flex items-center justify-center transition-colors cursor-pointer"
            >
              <FaTimes />
            </button>

            <div className="relative bg-black flex items-center justify-center max-h-[72vh]">
              <img
                src={activePhoto.image}
                alt={activePhoto.title}
                className="w-full max-h-[72vh] object-contain"
              />

              {visibleImages.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={showPrev}
                    aria-label="Previous photo"
                    className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/50 hover:bg-black/75 text-white flex items-center justify-center transition-colors cursor-pointer"
                  >
                    <FaChevronLeft />
                  </button>
                  <button
                    type="button"
                    onClick={showNext}
                    aria-label="Next photo"
                    className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/50 hover:bg-black/75 text-white flex items-center justify-center transition-colors cursor-pointer"
                  >
                    <FaChevronRight />
                  </button>
                </>
              )}
            </div>

            <div className="p-4 sm:p-5 flex items-center justify-between text-white">
              <div>
                <span className="text-[11px] uppercase tracking-[2.5px] text-[#E6B89C]">
                  {activePhoto.category}
                </span>
                <h3 className="font-serif text-xl sm:text-2xl">
                  {activePhoto.title}
                </h3>
              </div>
              <span className="text-xs text-white/60">
                {lightboxIndex + 1} / {visibleImages.length}
              </span>
            </div>
          </div>
        </div>
      )}

      <Footer />
    </>
  );
};

export default Gallery;
