import React, { useState } from "react";
import { useLocation } from "react-router-dom";
import Navbar from "../Components/Navbar";
import Footer from "../Components/Footer";
import {
  FaPhoneAlt,
  FaEnvelope,
  FaMapMarkerAlt,
  FaClock,
  FaCheckCircle,
  FaInstagram,
  FaWhatsapp,
} from "react-icons/fa";

const SALON_WHATSAPP = "916387254332";

const buildWhatsAppUrl = (data) => {
  const lines = [
    "Hello The Heart Beauty!",
    "",
    `*Name:* ${data.name}`,
    `*Phone:* ${data.phone}`,
    `*Email:* ${data.email}`,
    `*Service:* ${data.service}`,
    data.preferredDate ? `*Preferred Date:* ${data.preferredDate}` : null,
    `*Message:* ${data.message}`,
  ].filter((line) => line !== null);

  return `https://wa.me/${SALON_WHATSAPP}?text=${encodeURIComponent(lines.join("\n"))}`;
};

const serviceOptions = [
  "General Inquiry",
  "Hair Services",
  "Facial & Skin Care",
  "Makeup Artistry",
  "Nail Care",
  "Bridal Services",
  "Spa & Wellness",
];

const Contact = () => {
  const location = useLocation();
  const initialService = location.state?.selectedService || "General Inquiry";

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    service: initialService,
    preferredDate: "",
    message: "",
  });

  const [submittedData, setSubmittedData] = useState(null);

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const whatsappUrl = buildWhatsAppUrl(formData);
    window.open(whatsappUrl, "_blank", "noopener,noreferrer");
    setSubmittedData({ ...formData, whatsappUrl });
    setFormData({
      name: "",
      email: "",
      phone: "",
      service: "General Inquiry",
      preferredDate: "",
      message: "",
    });
  };

  return (
    <>
      <Navbar />

      <main className="w-full bg-[#FBF7F2] pt-16 lg:pt-20 overflow-x-hidden">
        {/* Hero */}
        <section className="w-full py-10 sm:py-16 lg:py-20 px-5 sm:px-6 bg-[#F3EAE0]/70 border-b border-[#E8DDD1]">
          <div className="max-w-[850px] mx-auto text-center">
            <p className="text-xs sm:text-sm tracking-[3.5px] uppercase text-[#6B4F3A] font-semibold">
              Contact Us
            </p>
            <h1 className="mt-2.5 text-4xl sm:text-5xl lg:text-6xl font-serif font-semibold text-[#261B16] leading-tight">
              Let&apos;s Talk About Your Beauty
            </h1>
            <p className="mt-4 max-w-[600px] mx-auto text-sm sm:text-base text-[#5E4B40] leading-relaxed">
              Have a question or ready to book your visit? Reach out and we will
              be happy to reserve your appointment.
            </p>
          </div>
        </section>

        {/* Contact Grid */}
        <section className="w-full py-10 sm:py-16 px-5 sm:px-6">
          <div className="max-w-[1240px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 lg:gap-10">
            {/* Studio Details */}
            <div className="lg:col-span-5 bg-[#261B16] text-[#FBF7F2] rounded-3xl p-6 sm:p-9 flex flex-col justify-between shadow-lg">
              <div>
                <p className="text-xs tracking-[3px] uppercase text-[#C28A68] font-semibold">
                  Visit The Studio
                </p>
                <h2 className="mt-2.5 text-3xl sm:text-4xl font-serif font-semibold text-white">
                  We&apos;d Love To Welcome You
                </h2>
                <p className="mt-4 text-sm text-[#D6C8BC] leading-relaxed">
                  Whether you are planning a quick refresh or a bridal session,
                  reach us directly by phone, email, or visit our Ankleshwar
                  studio.
                </p>

                <div className="mt-8 space-y-5">
                  <a
                    href="tel:+916387254332"
                    className="flex items-start gap-4 group"
                  >
                    <div className="w-11 h-11 rounded-2xl bg-white/10 group-hover:bg-[#C28A68] text-white flex items-center justify-center shrink-0 transition-colors">
                      <FaPhoneAlt className="text-sm" />
                    </div>
                    <div>
                      <h3 className="text-sm font-semibold text-white">Phone</h3>
                      <p className="mt-0.5 text-sm text-[#D6C8BC] group-hover:text-white transition-colors">
                        +91 63872 54332
                      </p>
                    </div>
                  </a>

                  <a
                    href="mailto:hello@theheartbeauty.com"
                    className="flex items-start gap-4 group"
                  >
                    <div className="w-11 h-11 rounded-2xl bg-white/10 group-hover:bg-[#C28A68] text-white flex items-center justify-center shrink-0 transition-colors">
                      <FaEnvelope className="text-sm" />
                    </div>
                    <div>
                      <h3 className="text-sm font-semibold text-white">Email</h3>
                      <p className="mt-0.5 text-sm text-[#D6C8BC] group-hover:text-white transition-colors">
                        hello@theheartbeauty.com
                      </p>
                    </div>
                  </a>

                  <div className="flex items-start gap-4">
                    <div className="w-11 h-11 rounded-2xl bg-white/10 text-white flex items-center justify-center shrink-0">
                      <FaMapMarkerAlt className="text-sm" />
                    </div>
                    <div>
                      <h3 className="text-sm font-semibold text-white">Address</h3>
                      <p className="mt-0.5 text-sm text-[#D6C8BC] leading-relaxed">
                        Ganesh Square, F 15–16, 500 Quarter Rd, nr. PNB Bank,
                        GIDC Timber Market, Ankleshwar, Gujarat 393002, India
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-11 h-11 rounded-2xl bg-white/10 text-white flex items-center justify-center shrink-0">
                      <FaClock className="text-sm" />
                    </div>
                    <div>
                      <h3 className="text-sm font-semibold text-white">
                        Opening Hours
                      </h3>
                      <p className="mt-0.5 text-sm text-[#D6C8BC] leading-relaxed">
                        Monday – Sunday: 10:00 AM – 8:00 PM
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-8 pt-6 border-t border-white/10 flex flex-wrap items-center gap-4">
                <a
                  href={`https://wa.me/${SALON_WHATSAPP}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-sm font-medium text-[#25D366] hover:text-white transition-colors"
                >
                  <FaWhatsapp className="text-base" />
                  <span>WhatsApp Us</span>
                </a>
                <a
                  href="https://www.instagram.com/_the_heart_beauty_/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-sm font-medium text-[#E6B89C] hover:text-white transition-colors"
                >
                  <FaInstagram />
                  <span>@_the_heart_beauty_</span>
                </a>
              </div>
            </div>

            {/* Contact / Appointment Form */}
            <div className="lg:col-span-7 bg-white rounded-3xl p-6 sm:p-10 border border-[#E8DDD1] shadow-sm">
              {submittedData ? (
                <div className="h-full flex flex-col items-center justify-center text-center py-10 px-4">
                  <div className="w-16 h-16 rounded-full bg-[#F3EAE0] text-[#6B4F3A] flex items-center justify-center text-3xl">
                    <FaCheckCircle />
                  </div>
                  <h2 className="mt-5 text-3xl font-serif font-semibold text-[#261B16]">
                    Thank You, {submittedData.name}!
                  </h2>
                  <p className="mt-3 text-sm sm:text-base text-[#5E4B40] max-w-md leading-relaxed">
                    Your inquiry for{" "}
                    <span className="font-semibold text-[#261B16]">
                      {submittedData.service}
                    </span>{" "}
                    is ready on WhatsApp for{" "}
                    <span className="font-medium text-[#261B16]">
                      +91 63872 54332
                    </span>
                    . If WhatsApp didn&apos;t open automatically, tap below.
                  </p>
                  <div className="mt-7 flex flex-wrap justify-center gap-3">
                    <a
                      href={submittedData.whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-7 py-3 rounded-full bg-[#25D366] hover:bg-[#1fb858] text-white text-sm font-semibold transition-colors"
                    >
                      <FaWhatsapp className="text-base" />
                      <span>Open WhatsApp</span>
                    </a>
                    <button
                      type="button"
                      onClick={() => setSubmittedData(null)}
                      className="px-7 py-3 rounded-full bg-[#6B4F3A] hover:bg-[#4E3727] text-white text-sm font-medium transition-colors cursor-pointer"
                    >
                      Send Another Message
                    </button>
                  </div>
                </div>
              ) : (
                <>
                  <p className="text-xs tracking-[3px] uppercase text-[#6B4F3A] font-semibold">
                    Send A Message
                  </p>
                  <h2 className="mt-2 text-3xl sm:text-4xl font-serif font-semibold text-[#261B16]">
                    Book or Inquire
                  </h2>

                  <form onSubmit={handleSubmit} className="mt-7 space-y-5">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div>
                        <label
                          htmlFor="name"
                          className="block text-xs uppercase tracking-wider font-semibold text-[#4E3727] mb-2"
                        >
                          Your Name
                        </label>
                        <input
                          id="name"
                          type="text"
                          name="name"
                          value={formData.name}
                          onChange={handleChange}
                          placeholder="Enter your full name"
                          required
                          className="w-full px-4 py-3 rounded-xl bg-[#FBF7F2] border border-[#E8DDD1] text-sm outline-none focus:border-[#6B4F3A] focus:bg-white transition-all"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="phone"
                          className="block text-xs uppercase tracking-wider font-semibold text-[#4E3727] mb-2"
                        >
                          Phone Number
                        </label>
                        <input
                          id="phone"
                          type="tel"
                          name="phone"
                          value={formData.phone}
                          onChange={handleChange}
                          placeholder="+91 63872 54332"
                          required
                          className="w-full px-4 py-3 rounded-xl bg-[#FBF7F2] border border-[#E8DDD1] text-sm outline-none focus:border-[#6B4F3A] focus:bg-white transition-all"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div>
                        <label
                          htmlFor="email"
                          className="block text-xs uppercase tracking-wider font-semibold text-[#4E3727] mb-2"
                        >
                          Email Address
                        </label>
                        <input
                          id="email"
                          type="email"
                          name="email"
                          value={formData.email}
                          onChange={handleChange}
                          placeholder="you@example.com"
                          required
                          className="w-full px-4 py-3 rounded-xl bg-[#FBF7F2] border border-[#E8DDD1] text-sm outline-none focus:border-[#6B4F3A] focus:bg-white transition-all"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="service"
                          className="block text-xs uppercase tracking-wider font-semibold text-[#4E3727] mb-2"
                        >
                          Service Interest
                        </label>
                        <select
                          id="service"
                          name="service"
                          value={formData.service}
                          onChange={handleChange}
                          className="w-full px-4 py-3 rounded-xl bg-[#FBF7F2] border border-[#E8DDD1] text-sm outline-none focus:border-[#6B4F3A] focus:bg-white transition-all"
                        >
                          {serviceOptions.map((option) => (
                            <option key={option} value={option}>
                              {option}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="preferredDate"
                        className="block text-xs uppercase tracking-wider font-semibold text-[#4E3727] mb-2"
                      >
                        Preferred Date (Optional)
                      </label>
                      <input
                        id="preferredDate"
                        type="date"
                        name="preferredDate"
                        value={formData.preferredDate}
                        onChange={handleChange}
                        className="w-full px-4 py-3 rounded-xl bg-[#FBF7F2] border border-[#E8DDD1] text-sm outline-none focus:border-[#6B4F3A] focus:bg-white transition-all"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="message"
                        className="block text-xs uppercase tracking-wider font-semibold text-[#4E3727] mb-2"
                      >
                        Message
                      </label>
                      <textarea
                        id="message"
                        name="message"
                        value={formData.message}
                        onChange={handleChange}
                        placeholder="Tell us about your preferred time or styling goals..."
                        rows="4"
                        required
                        className="w-full px-4 py-3 rounded-xl bg-[#FBF7F2] border border-[#E8DDD1] text-sm outline-none resize-none focus:border-[#6B4F3A] focus:bg-white transition-all"
                      />
                    </div>

                    <button
                      type="submit"
                      className="salon-btn w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-8 py-3.5 rounded-full bg-[#6B4F3A] hover:bg-[#4E3727] text-white text-sm font-semibold shadow-sm cursor-pointer"
                    >
                      <FaWhatsapp className="text-base text-[#25D366]" />
                      <span>Send Message on WhatsApp</span>
                    </button>
                  </form>
                </>
              )}
            </div>
          </div>
        </section>

        {/* Map Section */}
        <section className="w-full pb-16 sm:pb-20 px-4 sm:px-6">
          <div className="max-w-[1240px] mx-auto">
            <div className="rounded-3xl overflow-hidden h-[300px] sm:h-[400px] border border-[#E8DDD1] shadow-sm bg-[#F3EAE0]">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3709.465094086563!2d73.02279977472998!3d21.60679306767562!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be0231f18cf83b9%3A0x9112b4fbd6f36560!2sThe%20heart%20beauty%20salon!5e0!3m2!1sen!2sin!4v1791213665883!5m2!1sen!2sin"
                className="w-full h-full border-0"
                allowFullScreen
                loading="lazy"
                referrerPolicy="strict-origin-when-cross-origin"
                title="The Heart Beauty Salon Location"
              />
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
};

export default Contact;
