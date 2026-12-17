import React, { useRef, useState } from "react";
import { NavLink } from "react-router-dom";
import Navbar from "../Components/Navbar";
import Footer from "../Components/Footer";

import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";

import {
  FaCut,
  FaSpa,
  FaPaintBrush,
  FaHandSparkles,
  FaStar,
  FaArrowRight,
  FaQuoteLeft,
  FaGem,
  FaHeart,
  FaLeaf,
  FaCheckCircle,
  FaPlay,
  FaPause,
  FaVolumeUp,
  FaVolumeMute,
  FaPhoneAlt,
  FaWhatsapp,
  FaMapMarkerAlt,
} from "react-icons/fa";

import Image1 from "../images/HomeSalider2.png";
import Image2 from "../images/HomeSalider1.png";
import Image3 from "../images/HomeSalider3.png";

import AboutImg from "../images/HomeAbout.png";
import StudioVideo from "../assets/studio-video.mp4";
import Gallery1 from "../images/H1.webp";
import Gallery2 from "../images/H2.webp";
import Gallery3 from "../images/H3.webp";
import Gallery4 from "../images/H4.webp";

const pillars = [
  {
    icon: FaCut,
    title: "Hair Studio",
    description: "Precision cuts, styling, coloring & nourishing hair spa.",
  },
  {
    icon: FaSpa,
    title: "Facial & Spa",
    description: "Restorative facials and calming skin rituals for natural glow.",
  },
  {
    icon: FaPaintBrush,
    title: "Signature Makeup",
    description: "Flawless bridal, party & occasion looks tailored to you.",
  },
  {
    icon: FaHandSparkles,
    title: "Nails & Care",
    description: "Manicures, pedicures & refined nail artistry.",
  },
];

const servicesData = [
  {
    tag: "Hair Care",
    title: "Hair Styling & Treatments",
    description:
      "Bespoke haircuts, glossy blowouts, coloring, and deep-repair rituals for healthy, effortless movement.",
    image: Gallery1,
  },
  {
    tag: "Skin Rituals",
    title: "Facial & Skincare",
    description:
      "Targeted glow facials and gentle skin polishing designed to hydrate, brighten, and refresh.",
    image: Gallery2,
  },
  {
    tag: "Occasions",
    title: "Bridal & Party Makeup",
    description:
      "Luminous HD and soft-glam artistry crafted to look radiant in person and timeless in photos.",
    image: Gallery3,
  },
  {
    tag: "Hand & Foot",
    title: "Nail Care & Artistry",
    description:
      "Clean, polished manicures, soothing pedicures, and delicate nail designs for every mood.",
    image: Gallery4,
  },
];

const whyChooseData = [
  {
    icon: FaGem,
    title: "Skilled Specialists",
    description:
      "Trained stylists and estheticians who listen closely and craft every detail with care.",
  },
  {
    icon: FaLeaf,
    title: "Curated Products",
    description:
      "Skin-friendly, salon-grade formulations selected for gentle care and lasting radiance.",
  },
  {
    icon: FaSpa,
    title: "Calm Atmosphere",
    description:
      "A peaceful, hygienic sanctuary designed so every appointment feels like an unhurried pause.",
  },
  {
    icon: FaHeart,
    title: "Personalized Care",
    description:
      "Every treatment is tailored to your skin type, hair texture, and personal style.",
  },
];

const galleryData = [
  { image: Gallery1, title: "Signature Hair Styling", category: "Hair" },
  { image: Gallery2, title: "Luminous Skin Glow", category: "Facial" },
  { image: Gallery3, title: "Soft Glam Artistry", category: "Makeup" },
  { image: Gallery4, title: "Refined Nail Care", category: "Nails" },
];

const testimonialsData = [
  {
    name: "Priya Sharma",
    initials: "PS",
    role: "Regular Client",
    review:
      "The service was wonderful and the team was so warm and attentive. I felt completely relaxed and loved my look.",
  },
  {
    name: "Neha Verma",
    initials: "NV",
    role: "Bridal & Event Client",
    review:
      "Such a serene salon atmosphere! My hair styling and makeup stayed fresh all evening and felt completely natural.",
  },
  {
    name: "Ananya Singh",
    initials: "AS",
    role: "Skincare Client",
    review:
      "They always listen carefully before starting any treatment. Every visit leaves my skin glowing and refreshed.",
  },
];

const Home = () => {
  const videoRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(true);

  const togglePlay = () => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      video.play();
      setIsPlaying(true);
    } else {
      video.pause();
      setIsPlaying(false);
    }
  };

  const toggleMute = () => {
    const video = videoRef.current;
    if (!video) return;
    video.muted = !video.muted;
    setIsMuted(video.muted);
  };

  return (
    <>
      <Navbar />

      <main className="w-full bg-[#FBF7F2] pt-16 lg:pt-20 overflow-x-hidden">
        {/* Hero Section — Salon Concierge Welcome */}
        <section className="w-full px-4 sm:px-6 lg:px-8 pt-4 sm:pt-7 lg:pt-10 pb-8 sm:pb-12">
          <div className="max-w-[1240px] mx-auto rounded-[1.75rem] sm:rounded-3xl bg-gradient-to-br from-[#F5ECE2] via-[#F3EAE0]/90 to-[#EFE3D5] border border-[#E8DDD1] p-4 sm:p-8 lg:p-10 shadow-[0_16px_45px_rgba(38,27,22,0.07)]">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 lg:gap-10 items-center">
              {/* Left Editorial Copy */}
              <div className="lg:col-span-6 order-2 lg:order-1">
                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/95 border border-[#E8DDD1] text-[#6B4F3A] text-[10px] sm:text-xs uppercase tracking-[2px] sm:tracking-[2.5px] font-semibold shadow-2xs">
                  <span className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
                  </span>
                  <span>Open Daily · 10 AM – 8 PM</span>
                </div>

                <h1 className="mt-3.5 sm:mt-4 text-[32px] sm:text-4xl lg:text-5xl font-serif font-semibold text-[#261B16] leading-[1.08]">
                  Welcome Into Calm Luxury &amp; Care
                </h1>

                <p className="mt-3 sm:mt-4 text-sm sm:text-base text-[#5E4B40] leading-relaxed max-w-lg">
                  Thoughtful hair styling, soothing facials, and luminous bridal
                  artistry crafted around your natural glow.
                </p>

                <div className="mt-5 sm:mt-6 grid grid-cols-2 sm:flex sm:flex-wrap items-center gap-2.5 sm:gap-3">
                  <NavLink
                    to="/contact"
                    className="salon-btn inline-flex items-center justify-center gap-2 px-4 sm:px-6 py-3 rounded-full bg-[#6B4F3A] hover:bg-[#4E3727] text-white text-xs sm:text-sm font-medium shadow-sm"
                  >
                    <span>Book Visit</span>
                    <FaArrowRight className="text-[11px]" />
                  </NavLink>

                  <NavLink
                    to="/services"
                    className="salon-btn inline-flex items-center justify-center gap-2 px-4 sm:px-6 py-3 rounded-full bg-white hover:bg-[#261B16] border border-[#E8DDD1] hover:border-[#261B16] text-[#261B16] hover:text-white text-xs sm:text-sm font-medium"
                  >
                    <span>Menu &amp; Care</span>
                  </NavLink>
                </div>

                {/* Quick Salon Concierge Actions on Phone */}
                <div className="mt-5 pt-4 border-t border-[#E4D6C7] grid grid-cols-3 gap-2 sm:hidden">
                  <a
                    href="tel:+916387254332"
                    className="flex items-center justify-center gap-1.5 py-2.5 rounded-xl bg-white/85 border border-[#E8DDD1] text-[11px] font-semibold text-[#261B16] active:scale-95 transition-transform"
                  >
                    <FaPhoneAlt className="text-[#6B4F3A] text-[11px]" />
                    <span>Call</span>
                  </a>
                  <a
                    href="https://wa.me/916387254332"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-1.5 py-2.5 rounded-xl bg-white/85 border border-[#E8DDD1] text-[11px] font-semibold text-[#261B16] active:scale-95 transition-transform"
                  >
                    <FaWhatsapp className="text-[#25D366] text-xs" />
                    <span>WhatsApp</span>
                  </a>
                  <NavLink
                    to="/contact"
                    className="flex items-center justify-center gap-1.5 py-2.5 rounded-xl bg-white/85 border border-[#E8DDD1] text-[11px] font-semibold text-[#261B16] active:scale-95 transition-transform"
                  >
                    <FaMapMarkerAlt className="text-[#C28A68] text-[11px]" />
                    <span>Location</span>
                  </NavLink>
                </div>
              </div>

              {/* Right Compact Hero Slider */}
              <div className="lg:col-span-6 order-1 lg:order-2">
                <div className="relative rounded-2xl overflow-hidden shadow-md border border-[#E8DDD1] bg-white">
                  <Swiper
                    modules={[Autoplay, Pagination]}
                    slidesPerView={1}
                    loop={true}
                    autoplay={{ delay: 3800, disableOnInteraction: false }}
                    pagination={{ clickable: true }}
                    className="hero-swiper w-full h-[215px] sm:h-[290px] lg:h-[360px]"
                  >
                    {[Image1, Image2, Image3].map((img, idx) => (
                      <SwiperSlide key={idx}>
                        <div className="relative w-full h-full">
                          <img
                            src={img}
                            alt={`The Heart Beauty Studio ${idx + 1}`}
                            className="w-full h-full object-cover"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-[#1B120E]/45 via-transparent to-transparent" />
                        </div>
                      </SwiperSlide>
                    ))}
                  </Swiper>

                  <div className="pointer-events-none absolute top-3 left-3 z-10 px-3 py-1 rounded-full bg-[#1B120E]/55 backdrop-blur-md border border-white/15 text-[10px] uppercase tracking-[2px] text-[#FBF7F2] font-medium">
                    Ankleshwar Studio
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Specialties Strip */}
        <section className="w-full py-10 sm:py-14">
          <div className="max-w-[1240px] mx-auto px-5 sm:px-6 lg:px-8">
            <div className="text-center max-w-2xl mx-auto">
              <p className="text-[11px] sm:text-sm tracking-[3px] sm:tracking-[3.5px] uppercase text-[#6B4F3A] font-semibold">
                Curated Specialties
              </p>
              <h2 className="mt-2 text-3xl sm:text-4xl lg:text-5xl font-serif font-semibold text-[#261B16]">
                Beauty That Feels Like You
              </h2>
              <p className="mt-2.5 text-sm sm:text-base text-[#5E4B40] leading-relaxed">
                Every visit blends modern technique with gentle personal care so
                you leave refreshed and radiant.
              </p>
            </div>

            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-5 mt-8 sm:mt-10">
              {pillars.map((item, idx) => {
                const Icon = item.icon;
                return (
                  <NavLink
                    key={idx}
                    to="/services"
                    className="salon-card group p-4 sm:p-6 rounded-2xl bg-white border border-[#E8DDD1] flex flex-col items-center text-center"
                  >
                    <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-[#F3EAE0] text-[#6B4F3A] group-hover:bg-[#6B4F3A] group-hover:text-white group-hover:scale-110 group-hover:-rotate-3 flex items-center justify-center text-lg sm:text-xl transition-all duration-300">
                      <Icon />
                    </div>
                    <h3 className="mt-3.5 sm:mt-4 text-base sm:text-xl font-serif font-semibold text-[#261B16]">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 text-xs sm:text-sm text-[#6B5A50] leading-relaxed">
                      {item.description}
                    </p>
                  </NavLink>
                );
              })}
            </div>
          </div>
        </section>

        {/* Editorial About Section */}
        <section className="w-full py-12 sm:py-16 lg:py-20 bg-[#F3EAE0]/65 border-y border-[#E8DDD1]">
          <div className="max-w-[1240px] mx-auto px-5 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-9 lg:gap-14 items-center">
              {/* Framed Portrait */}
              <div className="lg:col-span-5 flex justify-center px-2 sm:px-0">
                <div className="relative w-full max-w-[310px] sm:max-w-[400px]">
                  <div className="absolute -inset-2.5 sm:-inset-3 rounded-[2rem] border border-[#C28A68]/40 translate-x-2 translate-y-2 pointer-events-none" />
                  <img
                    src={AboutImg}
                    alt="The Heart Beauty Studio"
                    className="relative w-full h-[340px] sm:h-[440px] object-cover rounded-[2rem] shadow-lg"
                  />
                  <div className="absolute bottom-3.5 left-3.5 right-3.5 sm:right-auto sm:min-w-[230px] rounded-2xl bg-[#FBF7F2]/95 backdrop-blur-md border border-[#E8DDD1] p-3.5 sm:p-4 shadow-md">
                    <p className="text-[10px] sm:text-[11px] uppercase tracking-[2.5px] text-[#6B4F3A] font-semibold">
                      Our Promise
                    </p>
                    <p className="mt-0.5 font-serif text-base sm:text-lg font-semibold text-[#261B16]">
                      Tailored Care &amp; Warmth
                    </p>
                  </div>
                </div>
              </div>

              {/* Copy */}
              <div className="lg:col-span-7 text-center lg:text-left">
                <p className="text-[11px] sm:text-sm tracking-[3px] sm:tracking-[3.5px] uppercase text-[#6B4F3A] font-semibold">
                  About Us
                </p>

                <h2 className="mt-2.5 text-3xl sm:text-4xl lg:text-5xl font-serif font-semibold text-[#261B16] leading-tight">
                  A Sanctuary Crafted Around Your Confidence
                </h2>

                <p className="mt-4 sm:mt-5 text-sm sm:text-base text-[#5E4B40] leading-relaxed">
                  At The Heart Beauty, we believe beauty is never rushed. It is
                  about feeling genuinely heard, comfortable, and radiant in
                  your own skin.
                </p>

                <p className="mt-3 text-sm sm:text-base text-[#5E4B40] leading-relaxed">
                  From everyday hair refreshers to bridal transformations, our
                  team combines trusted products with attentive artistry.
                </p>

                <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-2.5 sm:gap-3">
                  {[
                    "Hygienic Studio",
                    "Custom Consultations",
                    "Premium Products",
                  ].map((point) => (
                    <div
                      key={point}
                      className="flex items-center justify-center lg:justify-start gap-2 px-3.5 py-2.5 rounded-xl bg-white/85 border border-[#E8DDD1] text-xs sm:text-sm font-medium text-[#261B16]"
                    >
                      <FaCheckCircle className="text-[#C28A68] shrink-0" />
                      <span>{point}</span>
                    </div>
                  ))}
                </div>

                <div className="mt-7 flex justify-center lg:justify-start">
                  <NavLink
                    to="/about"
                    className="salon-btn inline-flex items-center gap-2 px-7 py-3 rounded-full bg-[#261B16] hover:bg-[#4E3727] text-white text-sm font-medium"
                  >
                    <span>Read Our Story</span>
                    <FaArrowRight className="text-xs" />
                  </NavLink>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Popular Services — Horizontal Swipe Deck on Phone, 4-col Grid on Desktop */}
        <section className="w-full py-12 sm:py-18 lg:py-20">
          <div className="max-w-[1240px] mx-auto px-5 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-3">
              <div className="max-w-xl">
                <p className="text-[11px] sm:text-sm tracking-[3px] sm:tracking-[3.5px] uppercase text-[#6B4F3A] font-semibold">
                  Our Services
                </p>
                <h2 className="mt-2 text-3xl sm:text-4xl lg:text-5xl font-serif font-semibold text-[#261B16]">
                  Popular Beauty Treatments
                </h2>
              </div>

              <div className="flex items-center justify-between md:justify-end gap-4">
                <span className="sm:hidden text-[11px] text-[#8C7567] font-medium">
                  Swipe cards →
                </span>
                <NavLink
                  to="/services"
                  className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-[#6B4F3A] hover:text-[#261B16] transition-colors"
                >
                  <span>View Full Menu</span>
                  <FaArrowRight className="text-xs" />
                </NavLink>
              </div>
            </div>

            <div className="mt-7 sm:mt-9 flex overflow-x-auto snap-x snap-mandatory gap-4 -mx-5 px-5 pb-3 no-scrollbar sm:mx-0 sm:px-0 sm:pb-0 sm:grid sm:grid-cols-2 lg:grid-cols-4 sm:gap-5">
              {servicesData.map((service, index) => (
                <div
                  key={index}
                  className="salon-card group w-[78vw] max-w-[290px] shrink-0 snap-center sm:w-auto sm:max-w-none bg-white rounded-2xl overflow-hidden border border-[#E8DDD1] flex flex-col"
                >
                  <div className="relative h-52 sm:h-60 overflow-hidden">
                    <img
                      src={service.image}
                      alt={service.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <span className="absolute top-3 left-3 px-3 py-1 rounded-full bg-[#FBF7F2]/95 backdrop-blur-sm text-[11px] font-semibold tracking-wide text-[#261B16] shadow-2xs">
                      {service.tag}
                    </span>
                  </div>

                  <div className="p-5 flex-1 flex flex-col justify-between">
                    <div>
                      <h3 className="text-xl font-serif font-semibold text-[#261B16]">
                        {service.title}
                      </h3>
                      <p className="mt-2 text-sm text-[#5E4B40] leading-relaxed">
                        {service.description}
                      </p>
                    </div>

                    <NavLink
                      to="/services"
                      className="inline-flex items-center gap-2 mt-5 text-sm font-semibold text-[#6B4F3A] group-hover:text-[#261B16] transition-colors"
                    >
                      <span>Explore Service</span>
                      <FaArrowRight className="text-xs transition-transform duration-200 group-hover:translate-x-1" />
                    </NavLink>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Dark Espresso Contrast Section — Why Choose Us */}
        <section className="w-full py-12 sm:py-18 lg:py-20 bg-[#261B16] text-[#FBF7F2]">
          <div className="max-w-[1240px] mx-auto px-5 sm:px-6 lg:px-8">
            <div className="text-center max-w-2xl mx-auto">
              <p className="text-[11px] sm:text-sm tracking-[3px] sm:tracking-[3.5px] uppercase text-[#C28A68] font-semibold">
                Why Choose Us
              </p>
              <h2 className="mt-2.5 text-3xl sm:text-4xl lg:text-5xl font-serif font-semibold text-white">
                Beauty Care Made Special
              </h2>
              <p className="mt-3 text-sm sm:text-base text-[#D6C8BC] leading-relaxed">
                We pair experienced hands with calming hospitality so every
                session feels indulgent and uplifting.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mt-9 sm:mt-10">
              {whyChooseData.map((item, index) => {
                const Icon = item.icon;
                return (
                  <div
                    key={index}
                    className="group p-5 sm:p-6 rounded-2xl bg-white/5 border border-white/10 hover:bg-white/10 hover:border-[#C28A68]/60 hover:-translate-y-1 active:scale-[0.985] transition-all duration-300"
                  >
                    <div className="w-12 h-12 rounded-xl bg-[#C28A68] text-white flex items-center justify-center text-lg shadow-sm group-hover:scale-110 transition-transform duration-300">
                      <Icon />
                    </div>
                    <h3 className="mt-4 sm:mt-5 text-xl font-serif font-semibold text-white">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm text-[#D6C8BC] leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Studio Video Reel Showcase */}
        <section className="w-full py-12 sm:py-18 lg:py-20 bg-[#F3EAE0]/70 border-b border-[#E8DDD1]">
          <div className="max-w-[1160px] mx-auto px-5 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
              {/* Portrait Video Frame */}
              <div className="lg:col-span-5 flex justify-center px-2 sm:px-0">
                <div className="relative w-full max-w-[270px] sm:max-w-[310px] lg:max-w-[330px]">
                  <div className="absolute -inset-2.5 rounded-[2.2rem] border border-[#C28A68]/40 translate-x-2 translate-y-2 pointer-events-none" />
                  <div className="relative aspect-[9/16] rounded-[2rem] overflow-hidden bg-[#1B120E] border-4 border-white shadow-[0_20px_50px_rgba(38,27,22,0.18)]">
                    <video
                      ref={videoRef}
                      src={StudioVideo}
                      autoPlay
                      loop
                      muted={isMuted}
                      playsInline
                      onClick={togglePlay}
                      className="w-full h-full object-cover cursor-pointer"
                    />

                    {/* Subtle Top Tag */}
                    <div className="pointer-events-none absolute top-3.5 left-3.5 px-3 py-1 rounded-full bg-[#1B120E]/60 backdrop-blur-md border border-white/15 text-[10px] uppercase tracking-[2px] text-[#FBF7F2] font-semibold">
                      Studio Reel
                    </div>

                    {/* Interactive Bottom Video Controls */}
                    <div className="absolute bottom-3.5 inset-x-3.5 flex items-center justify-between gap-2 px-3 py-2 rounded-2xl bg-[#1B120E]/70 backdrop-blur-md border border-white/15">
                      <button
                        type="button"
                        onClick={togglePlay}
                        aria-label={isPlaying ? "Pause video" : "Play video"}
                        className="inline-flex items-center gap-2 text-xs font-medium text-white hover:text-[#E6B89C] active:scale-95 transition-all cursor-pointer"
                      >
                        <span className="w-7 h-7 rounded-full bg-white/15 flex items-center justify-center">
                          {isPlaying ? (
                            <FaPause className="text-[10px]" />
                          ) : (
                            <FaPlay className="text-[10px] ml-0.5" />
                          )}
                        </span>
                        <span>{isPlaying ? "Pause" : "Play"}</span>
                      </button>

                      <button
                        type="button"
                        onClick={toggleMute}
                        aria-label={isMuted ? "Unmute video" : "Mute video"}
                        className="w-8 h-8 rounded-full bg-white/15 hover:bg-[#C28A68] text-white flex items-center justify-center active:scale-95 transition-all cursor-pointer"
                      >
                        {isMuted ? (
                          <FaVolumeMute className="text-xs" />
                        ) : (
                          <FaVolumeUp className="text-xs" />
                        )}
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              {/* Editorial Description */}
              <div className="lg:col-span-7 text-center lg:text-left">
                <p className="text-[11px] sm:text-sm tracking-[3px] sm:tracking-[3.5px] uppercase text-[#6B4F3A] font-semibold">
                  Experience In Motion
                </p>

                <h2 className="mt-2.5 text-3xl sm:text-4xl lg:text-5xl font-serif font-semibold text-[#261B16] leading-tight">
                  Step Inside The Heart Beauty Studio
                </h2>

                <p className="mt-4 text-sm sm:text-base text-[#5E4B40] leading-relaxed max-w-xl mx-auto lg:mx-0">
                  Take a closer look at our serene studio spaces, gentle beauty
                  rituals, and the care that goes into every hair, skin, and
                  bridal appointment.
                </p>

                <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-2.5 sm:gap-3 max-w-xl mx-auto lg:mx-0">
                  {[
                    "Calm Ambience",
                    "Thoughtful Styling",
                    "Hygienic Care",
                  ].map((item) => (
                    <div
                      key={item}
                      className="flex items-center justify-center lg:justify-start gap-2 px-3.5 py-2.5 rounded-xl bg-white border border-[#E8DDD1] text-xs sm:text-sm font-medium text-[#261B16]"
                    >
                      <FaCheckCircle className="text-[#C28A68] shrink-0" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>

                <div className="mt-7 flex flex-wrap justify-center lg:justify-start gap-3">
                  <NavLink
                    to="/contact"
                    className="salon-btn inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#6B4F3A] hover:bg-[#4E3727] text-white text-sm font-medium shadow-sm"
                  >
                    <span>Book Your Visit</span>
                    <FaArrowRight className="text-xs" />
                  </NavLink>
                  <NavLink
                    to="/gallery"
                    className="salon-btn inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white hover:bg-[#261B16] border border-[#E8DDD1] hover:border-[#261B16] text-[#261B16] hover:text-white text-sm font-medium"
                  >
                    <span>Explore Gallery</span>
                  </NavLink>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Gallery Preview */}
        <section className="w-full py-12 sm:py-18 lg:py-20">
          <div className="max-w-[1240px] mx-auto px-5 sm:px-6 lg:px-8">
            <div className="text-center max-w-2xl mx-auto">
              <p className="text-[11px] sm:text-sm tracking-[3px] sm:tracking-[3.5px] uppercase text-[#6B4F3A] font-semibold">
                Our Gallery
              </p>
              <h2 className="mt-2.5 text-3xl sm:text-4xl lg:text-5xl font-serif font-semibold text-[#261B16]">
                A Glimpse of Beauty
              </h2>
              <p className="mt-3 text-sm sm:text-base text-[#5E4B40] leading-relaxed">
                Real studio moments, bridal elegance, and radiant finishes.
              </p>
            </div>

            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-5 mt-8 sm:mt-10">
              {galleryData.map((item, index) => (
                <NavLink
                  key={index}
                  to="/gallery"
                  className="salon-card group relative aspect-[3/4] rounded-2xl overflow-hidden bg-[#F3EAE0] border border-[#E8DDD1]"
                >
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#1B120E]/85 via-transparent to-transparent opacity-85 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity duration-300 flex items-end p-3.5 sm:p-4">
                    <div>
                      <span className="text-[10px] uppercase tracking-[2px] text-[#E6B89C] font-semibold">
                        {item.category}
                      </span>
                      <h3 className="text-white font-serif text-base sm:text-xl leading-snug">
                        {item.title}
                      </h3>
                    </div>
                  </div>
                </NavLink>
              ))}
            </div>

            <div className="text-center mt-8 sm:mt-9">
              <NavLink
                to="/gallery"
                className="salon-btn inline-flex items-center gap-2 px-7 py-3 rounded-full border border-[#261B16] text-[#261B16] hover:bg-[#261B16] hover:text-white text-sm font-medium"
              >
                <span>View Full Gallery</span>
                <FaArrowRight className="text-xs" />
              </NavLink>
            </div>
          </div>
        </section>

        {/* Testimonials — Swipeable Cards on Phone */}
        <section className="w-full py-12 sm:py-18 lg:py-20 bg-[#F3EAE0]/70 border-t border-[#E8DDD1]">
          <div className="max-w-[1240px] mx-auto px-5 sm:px-6 lg:px-8">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 text-center sm:text-left">
              <div className="mx-auto sm:mx-0">
                <p className="text-[11px] sm:text-sm tracking-[3px] sm:tracking-[3.5px] uppercase text-[#6B4F3A] font-semibold">
                  Client Love
                </p>
                <h2 className="mt-2 text-3xl sm:text-4xl lg:text-5xl font-serif font-semibold text-[#261B16]">
                  What Our Clients Say
                </h2>
              </div>
              <span className="md:hidden text-[11px] text-[#8C7567] font-medium">
                Swipe reviews →
              </span>
            </div>

            <div className="mt-8 sm:mt-10 flex overflow-x-auto snap-x snap-mandatory gap-4 -mx-5 px-5 pb-2 no-scrollbar md:mx-0 md:px-0 md:pb-0 md:grid md:grid-cols-3 md:gap-5">
              {testimonialsData.map((item, index) => (
                <div
                  key={index}
                  className="salon-card w-[84vw] max-w-[330px] shrink-0 snap-center md:w-auto md:max-w-none p-6 sm:p-7 rounded-2xl bg-white border border-[#E8DDD1] shadow-sm flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <div className="flex gap-1 text-[#C28A68] text-sm">
                        {[...Array(5)].map((_, i) => (
                          <FaStar key={i} />
                        ))}
                      </div>
                      <FaQuoteLeft className="text-[#E8DDD1] text-2xl" />
                    </div>

                    <p className="mt-4 text-sm sm:text-base text-[#5E4B40] leading-relaxed">
                      &ldquo;{item.review}&rdquo;
                    </p>
                  </div>

                  <div className="mt-6 pt-4 border-t border-[#F3EAE0] flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-[#6B4F3A] text-white flex items-center justify-center text-xs font-semibold shrink-0">
                      {item.initials}
                    </div>
                    <div>
                      <h3 className="text-base font-semibold text-[#261B16]">
                        {item.name}
                      </h3>
                      <p className="text-xs text-[#6B4F3A]">{item.role}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Final Booking Banner */}
        <section className="w-full py-12 sm:py-18 lg:py-20 px-4 sm:px-6 lg:px-8">
          <div className="max-w-[1160px] mx-auto rounded-3xl bg-gradient-to-br from-[#6B4F3A] to-[#3B2A20] text-white p-7 sm:p-12 lg:p-16 text-center shadow-xl">
            <p className="text-[11px] sm:text-xs uppercase tracking-[3px] sm:tracking-[3.5px] text-[#E6B89C] font-semibold">
              Reserve Your Moment
            </p>
            <h2 className="mt-3 text-3xl sm:text-4xl lg:text-5xl font-serif font-semibold">
              Ready For Your Glow-Up?
            </h2>
            <p className="mt-3.5 text-sm sm:text-base text-[#EFE5DC] max-w-xl mx-auto leading-relaxed">
              Visit The Heart Beauty Studio in Ankleshwar for personalized hair,
              skincare, bridal, and spa care.
            </p>

            <div className="mt-7 flex flex-col sm:flex-row items-center justify-center gap-3">
              <NavLink
                to="/contact"
                className="salon-btn w-full sm:w-auto px-7 py-3.5 rounded-full bg-white text-[#261B16] hover:bg-[#F3EAE0] text-sm font-semibold"
              >
                Book Appointment
              </NavLink>
              <a
                href="tel:+916387254332"
                className="salon-btn w-full sm:w-auto px-7 py-3.5 rounded-full border border-white/30 hover:bg-white/10 text-white text-sm font-medium"
              >
                Call +91 63872 54332
              </a>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
};

export default Home;
