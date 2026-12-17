import React from "react";
import { NavLink } from "react-router-dom";
import Navbar from "../Components/Navbar";
import Footer from "../Components/Footer";
import {
  FaHeart,
  FaStar,
  FaSpa,
  FaUserCheck,
  FaArrowRight,
} from "react-icons/fa";
import Homeimg from "../images/HomeSalider2.png";
import About1 from "../images/Mackup-service.jpg";
import G1 from "../images/G1.jpg";
import G2 from "../images/G2.jpg";

const values = [
  {
    icon: FaHeart,
    title: "Personalized Care",
    description:
      "Services thoughtfully tailored around your skin, hair, and individual beauty goals.",
  },
  {
    icon: FaStar,
    title: "Premium Quality",
    description:
      "Trusted salon-grade products paired with gentle, modern beauty techniques.",
  },
  {
    icon: FaSpa,
    title: "Relaxing Experience",
    description:
      "A calm, spotless, and welcoming space created for unhurried self-care.",
  },
  {
    icon: FaUserCheck,
    title: "Beauty Experts",
    description:
      "Skilled stylists and makeup artists dedicated to detail and comfort.",
  },
];

const About = () => {
  return (
    <>
      <Navbar />

      <main className="w-full bg-[#FBF7F2] text-[#261B16] pt-16 lg:pt-20 overflow-x-hidden">
        {/* Atmospheric Hero */}
        <section className="relative w-full min-h-[240px] sm:min-h-[300px] lg:min-h-[340px] flex items-center justify-center overflow-hidden">
          <img
            src={Homeimg}
            alt="The Heart Beauty Studio"
            className="absolute inset-0 w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#1B120E]/85 via-[#1B120E]/60 to-[#1B120E]/45" />

          <div className="relative z-10 text-center text-white px-5 py-10 sm:py-12 max-w-3xl">
            <p className="text-xs sm:text-sm uppercase tracking-[4px] text-[#E6B89C] font-semibold">
              Welcome To The Heart Beauty
            </p>
            <h1 className="mt-3 text-4xl sm:text-5xl lg:text-6xl font-serif font-semibold leading-tight">
              Where Beauty Meets Confidence
            </h1>
            <p className="mt-4 text-sm sm:text-base text-white/85 max-w-xl mx-auto leading-relaxed">
              Discover a warm sanctuary where thoughtful care, artistry, and
              calm luxury come together.
            </p>
          </div>
        </section>

        {/* Story Section */}
        <section className="w-full py-12 sm:py-18 lg:py-20">
          <div className="max-w-[1200px] mx-auto px-5 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">
            <div className="relative px-2 sm:px-0">
              <div className="absolute -inset-2 sm:-inset-2.5 rounded-3xl border border-[#C28A68]/35 translate-x-2 translate-y-2 pointer-events-none" />
              <img
                src={About1}
                alt="Heart Beauty Salon Care"
                className="relative w-full h-[330px] sm:h-[450px] object-cover rounded-3xl shadow-md"
              />
              <div className="absolute -bottom-4 right-4 sm:right-6 bg-white border border-[#E8DDD1] shadow-xl rounded-2xl px-4 py-3 sm:px-5 sm:py-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-[#F3EAE0] flex items-center justify-center text-[#6B4F3A]">
                    <FaHeart />
                  </div>
                  <div>
                    <h3 className="font-serif font-semibold text-lg leading-tight text-[#261B16]">
                      The Heart Beauty
                    </h3>
                    <p className="text-xs text-[#6B4F3A]">Beauty With Care</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="pt-4 lg:pt-0">
              <p className="text-xs sm:text-sm uppercase tracking-[3.5px] text-[#6B4F3A] font-semibold">
                Our Story
              </p>

              <h2 className="mt-2.5 text-3xl sm:text-4xl lg:text-5xl font-serif font-semibold leading-tight text-[#261B16]">
                Beauty That Makes You Feel Truly Yourself
              </h2>

              <p className="mt-5 text-sm sm:text-base text-[#5E4B40] leading-relaxed">
                The Heart Beauty was created for those who believe self-care is
                more than a routine. Every appointment is crafted so you feel
                confident, calm, and genuinely looked after.
              </p>

              <p className="mt-4 text-sm sm:text-base text-[#5E4B40] leading-relaxed">
                From restorative facials and hair styling to bridal glam, our
                focus stays on attentive consultations and refined finishing
                touches.
              </p>

              <div className="mt-7 grid grid-cols-2 sm:flex sm:flex-wrap gap-3">
                <NavLink
                  to="/services"
                  className="salon-btn inline-flex items-center justify-center gap-2 px-5 sm:px-6 py-3 rounded-full bg-[#6B4F3A] hover:bg-[#4E3727] text-white text-xs sm:text-sm font-medium"
                >
                  <span>Explore Services</span>
                  <FaArrowRight className="text-xs" />
                </NavLink>
                <NavLink
                  to="/contact"
                  className="salon-btn inline-flex items-center justify-center gap-2 px-5 sm:px-6 py-3 rounded-full border border-[#261B16] text-[#261B16] hover:bg-[#261B16] hover:text-white text-xs sm:text-sm font-medium"
                >
                  <span>Book a Visit</span>
                </NavLink>
              </div>
            </div>
          </div>
        </section>

        {/* Core Values */}
        <section className="w-full py-12 sm:py-18 lg:py-20 bg-[#F3EAE0]/70 border-y border-[#E8DDD1]">
          <div className="max-w-[1200px] mx-auto px-5 sm:px-6 lg:px-8">
            <div className="text-center max-w-2xl mx-auto">
              <p className="text-xs sm:text-sm uppercase tracking-[3.5px] text-[#6B4F3A] font-semibold">
                Why Heart Beauty
              </p>
              <h2 className="mt-2.5 text-3xl sm:text-4xl lg:text-5xl font-serif font-semibold text-[#261B16]">
                More Than A Beauty Salon
              </h2>
              <p className="mt-3 text-sm sm:text-base text-[#5E4B40]">
                A peaceful space designed around comfort, cleanliness, and
                thoughtful personal attention.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mt-10">
              {values.map((item, idx) => {
                const Icon = item.icon;
                return (
                  <div
                    key={idx}
                    className="salon-card group p-5 sm:p-6 rounded-2xl bg-white border border-[#E8DDD1] text-center"
                  >
                    <div className="w-12 h-12 mx-auto rounded-2xl bg-[#F3EAE0] text-[#6B4F3A] group-hover:bg-[#6B4F3A] group-hover:text-white group-hover:scale-110 transition-all duration-300 flex items-center justify-center text-xl">
                      <Icon />
                    </div>
                    <h3 className="mt-4 text-xl font-serif font-semibold text-[#261B16]">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm text-[#5E4B40] leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Philosophy */}
        <section className="w-full py-12 sm:py-18 lg:py-20">
          <div className="max-w-[1200px] mx-auto px-5 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-9 lg:gap-14 items-center">
            <div>
              <p className="text-xs sm:text-sm uppercase tracking-[3.5px] text-[#6B4F3A] font-semibold">
                Our Philosophy
              </p>

              <h2 className="mt-2.5 text-3xl sm:text-4xl lg:text-5xl font-serif font-semibold text-[#261B16]">
                Your Beauty, Your Pace
              </h2>

              <p className="mt-5 text-sm sm:text-base text-[#5E4B40] leading-relaxed">
                We believe great beauty care starts with listening. Before any
                brush or treatment touches your skin or hair, we understand your
                comfort, preferences, and occasion.
              </p>

              <p className="mt-4 text-sm sm:text-base text-[#5E4B40] leading-relaxed">
                Every visit is an invitation to slow down, unwind, and step out
                feeling effortlessly radiant.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-4 items-start">
              <img
                src={G1}
                alt="Salon Hair Care"
                className="w-full h-56 sm:h-72 object-cover rounded-3xl shadow-sm"
              />
              <img
                src={G2}
                alt="Salon Treatment"
                className="w-full h-56 sm:h-72 object-cover rounded-3xl shadow-sm mt-6 sm:mt-10"
              />
            </div>
          </div>
        </section>

        {/* CTA Banner */}
        <section className="w-full py-14 sm:py-16 px-4 sm:px-6 bg-[#261B16] text-white">
          <div className="max-w-[780px] mx-auto text-center">
            <div className="w-12 h-12 mx-auto rounded-full bg-[#C28A68]/20 text-[#C28A68] flex items-center justify-center text-xl">
              <FaHeart />
            </div>

            <h2 className="mt-4 text-3xl sm:text-4xl lg:text-5xl font-serif font-semibold">
              Ready To Feel Your Best?
            </h2>

            <p className="mt-3 text-sm sm:text-base text-[#D6C8BC] max-w-md mx-auto">
              Treat yourself to a calming beauty experience at The Heart Beauty.
            </p>

            <div className="mt-7 flex flex-col sm:flex-row justify-center gap-3">
              <NavLink
                to="/contact"
                className="salon-btn px-7 py-3.5 rounded-full bg-[#C28A68] hover:bg-[#b07958] text-white text-sm font-semibold"
              >
                Book Appointment
              </NavLink>
              <NavLink
                to="/gallery"
                className="salon-btn px-7 py-3.5 rounded-full border border-white/25 hover:bg-white/10 text-white text-sm font-medium"
              >
                View Gallery
              </NavLink>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
};

export default About;
