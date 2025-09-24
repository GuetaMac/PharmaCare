import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const LandingPage = () => {
  const [activeNav, setActiveNav] = useState("home");
  const navigate = useNavigate();

  const handleNavClick = (section) => {
    setActiveNav(section);
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="bg-white sticky top-0 z-50 border-b border-gray-100">
        <div className="max-w-6xl mx-auto px-5">
          <div className="flex items-center justify-between h-[70px]">
            {/* Brand */}
            <a href="#" className="flex items-center gap-2.5 no-underline">
              <div className="w-9 h-9 bg-orange-500 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-lg">P</span>
              </div>
              <span className="font-bold text-orange-500 text-lg">
                PharmaCare
              </span>
            </a>

            {/* Navigation */}
            <nav className="flex gap-6">
              {["home", "about", "services", "contact", "blog"].map((item) => (
                <a
                  key={item}
                  href={`#${item}`}
                  onClick={() => handleNavClick(item)}
                  className={`font-semibold capitalize transition-colors ${
                    activeNav === item
                      ? "text-orange-500"
                      : "text-gray-700 hover:text-orange-500"
                  }`}
                >
                  {item === "about"
                    ? "About us"
                    : item === "contact"
                    ? "Contact us"
                    : item}
                </a>
              ))}
            </nav>

            {/* CTA Buttons */}
            <div className="flex gap-3">
              <button
                onClick={() => navigate("/login")}
                className="px-4 py-2.5 rounded-full font-bold text-orange-500 border-2 border-orange-500 bg-transparent hover:bg-orange-500 hover:text-white transition-all"
              >
                Sign in
              </button>
              <button
                onClick={() => navigate("/signup")}
                className="px-4 py-2.5 rounded-full font-bold bg-orange-500 text-white hover:bg-orange-600 transition-colors"
              >
                Sign up
              </button>
            </div>
          </div>
        </div>
      </header>

      <main>
        {/* Hero Section */}
        <section id="home" className="bg-white py-18 px-5">
          <div className="max-w-6xl mx-auto">
            <div className="grid grid-cols-2 gap-10 items-center">
              <div>
                <h1 className="text-5xl font-bold leading-tight text-gray-900 mb-3.5">
                  We create <span className="text-orange-500">solutions</span>{" "}
                  for your business
                </h1>
                <p className="text-gray-500 mb-4.5 text-lg">
                  Our team keeps a keen eye on emerging trends and technologies
                  to ensure your campaigns remain cutting‑edge.
                </p>
                <div className="flex gap-4 items-center">
                  <a
                    href="#"
                    className="px-6 py-3 rounded-full font-bold bg-orange-500 text-white hover:bg-orange-600 transition-colors"
                  >
                    Get Started
                  </a>
                  <a
                    href="#services"
                    className="text-gray-500 font-semibold flex items-center gap-2 hover:text-orange-500 transition-colors"
                  >
                    <div className="w-5 h-5 bg-orange-500 rounded-full flex items-center justify-center">
                      <div className="w-0 h-0 border-l-2 border-l-white border-y-2 border-y-transparent ml-0.5"></div>
                    </div>
                    Explore more
                  </a>
                </div>
              </div>
              <div className="relative min-h-[280px] flex items-center justify-center">
                <div className="absolute w-80 h-55 bg-gradient-to-br from-orange-200 to-orange-400 rounded-3xl transform -rotate-6 blur-[0.5px]"></div>
                <div className="relative z-10 flex gap-2">
                  <div className="text-6xl text-orange-500">
                    <i className="fas fa-user-doctor"></i>
                  </div>
                  <div className="text-6xl text-orange-500">
                    <i className="fas fa-capsules"></i>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Services Section */}
        <section id="services" className="bg-gray-50 py-15 px-5">
          <div className="max-w-6xl mx-auto text-center">
            <h2 className="text-3xl font-bold mb-2.5">
              We Provide The Best{" "}
              <span className="text-orange-500">Services</span>
            </h2>
            <p className="text-gray-500 mb-6">
              We offer a wide range of pharmacy and healthcare services.
            </p>

            <div className="grid grid-cols-4 gap-4.5">
              {[
                {
                  icon: "fa-stethoscope",
                  title: "e‑Consult",
                  desc: "Consult licensed pharmacists online for quick answers.",
                  color: "bg-yellow-400",
                },
                {
                  icon: "fa-hand-holding-medical",
                  title: "Medication",
                  desc: "Affordable prescription and OTC medicines delivered fast.",
                  color: "bg-green-500",
                },
                {
                  icon: "fa-bullhorn",
                  title: "Health Campaigns",
                  desc: "Community drives for vaccination and wellness awareness.",
                  color: "bg-purple-500",
                },
                {
                  icon: "fa-user-shield",
                  title: "Care Plans",
                  desc: "Personalized monthly plans for chronic conditions.",
                  color: "bg-orange-500",
                },
              ].map((service, index) => (
                <div
                  key={index}
                  className="bg-white border border-gray-100 rounded-xl p-5 text-left hover:-translate-y-1 transition-transform"
                >
                  <div
                    className={`w-11 h-11 rounded-lg ${service.color} text-white flex items-center justify-center mb-3`}
                  >
                    <i className={`fas ${service.icon}`}></i>
                  </div>
                  <h3 className="mb-1.5 font-semibold text-lg">
                    {service.title}
                  </h3>
                  <p className="text-gray-500 text-sm">{service.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Steps Section */}
        <section className="bg-orange-50 py-15 px-5">
          <div className="max-w-6xl mx-auto">
            <div className="grid grid-cols-2 gap-10 items-center">
              <div className="relative min-h-[200px] flex items-center justify-center">
                <div className="absolute w-55 h-40 bg-gradient-to-br from-orange-200 to-orange-400 rounded-3xl transform -rotate-6 blur-[0.5px]"></div>
                <div className="relative z-10 text-orange-500 text-6xl">
                  <i className="fas fa-tablet-screen-button"></i>
                </div>
              </div>
              <div>
                <h2 className="text-4xl font-bold mb-2.5">
                  Simple <span className="text-orange-500">Solutions!</span>
                </h2>
                <p className="text-gray-500 mb-3.5">
                  We understand that no two businesses are the same. Use our
                  3‑step flow to get started.
                </p>
                <ol className="list-none p-0 m-0 mb-4 grid gap-2.5">
                  {["Contact us", "Consult", "Place order", "Payment"].map(
                    (step, index) => (
                      <li
                        key={index}
                        className="bg-white border border-orange-100 rounded-xl p-2.5 px-3 font-semibold text-gray-700 flex items-center gap-2.5"
                      >
                        <span className="w-7 h-7 bg-orange-500 text-white rounded-full flex items-center justify-center font-extrabold text-sm">
                          {index + 1}
                        </span>
                        {step}
                      </li>
                    )
                  )}
                </ol>
                <div className="flex gap-4">
                  <a
                    href="#"
                    className="px-6 py-3 rounded-full font-bold bg-orange-500 text-white hover:bg-orange-600 transition-colors"
                  >
                    Get Started
                  </a>
                  <a
                    href="#about"
                    className="px-6 py-3 rounded-full font-bold border-2 border-orange-500 text-orange-500 bg-transparent hover:bg-orange-500 hover:text-white transition-all"
                  >
                    Read more
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Agency Section */}
        <section id="about" className="bg-white py-15 px-5">
          <div className="max-w-6xl mx-auto">
            <div className="grid grid-cols-2 gap-10 items-center">
              <div>
                <h2 className="text-3xl font-bold mb-2.5">
                  Our <span className="text-orange-500">Agency</span>
                </h2>
                <p className="text-gray-500 mb-3.5">
                  We believe in the power of data. Our analytics‑driven approach
                  allows us to make informed and timely decisions to optimize
                  your healthcare outcomes for maximum ROI.
                </p>
                <a
                  href="#contact"
                  className="inline-block px-6 py-3 rounded-full font-bold border-2 border-orange-500 text-orange-500 bg-transparent hover:bg-orange-500 hover:text-white transition-all"
                >
                  Read more
                </a>
              </div>
              <div className="flex gap-2.5 items-center justify-center">
                <div className="text-orange-500 text-6xl">
                  <i className="fas fa-chart-column"></i>
                </div>
                <div className="text-orange-500 text-6xl">
                  <i className="fas fa-chart-pie"></i>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Testimonials Section */}
        <section className="bg-gray-50 py-15 px-5">
          <div className="max-w-6xl mx-auto text-center">
            <h2 className="text-3xl font-bold mb-4">
              What <span className="text-orange-500">Clients</span> Say!
            </h2>
            <div className="grid grid-cols-3 gap-4.5">
              {[
                {
                  name: "James Parker",
                  review:
                    "Excellent service and fast delivery. Highly recommend!",
                },
                {
                  name: "Christy Dawn",
                  review: "The consultation helped me pick the right vitamins.",
                },
                {
                  name: "Yareli M.",
                  review: "Great prices and very responsive support team.",
                },
              ].map((testimonial, index) => (
                <div
                  key={index}
                  className="bg-white border border-gray-100 rounded-xl p-4.5 text-left"
                >
                  <h4 className="mb-1.5 font-semibold">{testimonial.name}</h4>
                  <p className="text-gray-500 text-sm">{testimonial.review}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Band Section */}
        <section
          id="contact"
          className="bg-gradient-to-r from-orange-500 to-orange-600 text-white py-6.5 px-5"
        >
          <div className="max-w-6xl mx-auto">
            <div className="flex items-center justify-between gap-4">
              <h3 className="text-xl font-extrabold">Ready to get started?</h3>
              <a
                href="#"
                className="px-6 py-3 rounded-full font-bold bg-white text-orange-500 hover:bg-gray-100 transition-colors"
              >
                Contact Us
              </a>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-gray-800 text-white py-12 px-5">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-4 gap-10 mb-7.5">
            <div>
              <h3 className="text-xl font-bold text-orange-500 mb-5">
                PharmaCare
              </h3>
              <p className="text-gray-300 mb-5 leading-relaxed">
                Your trusted partner in health and wellness. We provide quality
                medicines and health products with professional consultation.
              </p>
              <div className="space-y-2.5">
                <p className="flex items-center gap-2.5">
                  <i className="fas fa-phone text-orange-500"></i>
                  <span>+91 78785 35701</span>
                </p>
                <p className="flex items-center gap-2.5">
                  <i className="fas fa-envelope text-orange-500"></i>
                  <span>pharmacy@example.com</span>
                </p>
                <p className="flex items-center gap-2.5">
                  <i className="fas fa-map-marker-alt text-orange-500"></i>
                  <span>123 Health Street, Medical City</span>
                </p>
              </div>
            </div>
            <div>
              <h4 className="text-lg font-semibold text-orange-500 mb-5">
                Company
              </h4>
              <ul className="space-y-2.5">
                <li>
                  <a
                    href="#about"
                    className="text-gray-300 hover:text-orange-500 transition-colors"
                  >
                    About
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="text-gray-300 hover:text-orange-500 transition-colors"
                  >
                    Careers
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="text-gray-300 hover:text-orange-500 transition-colors"
                  >
                    Team
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="text-lg font-semibold text-orange-500 mb-5">
                Resources
              </h4>
              <ul className="space-y-2.5">
                <li>
                  <a
                    href="#"
                    className="text-gray-300 hover:text-orange-500 transition-colors"
                  >
                    Help Center
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="text-gray-300 hover:text-orange-500 transition-colors"
                  >
                    Privacy
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="text-gray-300 hover:text-orange-500 transition-colors"
                  >
                    Terms
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="text-lg font-semibold text-orange-500 mb-5">
                Follow Us
              </h4>
              <div className="flex gap-3.5">
                <a
                  href="#"
                  className="w-10 h-10 bg-orange-500 rounded-full flex items-center justify-center hover:bg-orange-600 transition-colors"
                >
                  <i className="fab fa-facebook text-white"></i>
                </a>
                <a
                  href="#"
                  className="w-10 h-10 bg-orange-500 rounded-full flex items-center justify-center hover:bg-orange-600 transition-colors"
                >
                  <i className="fab fa-twitter text-white"></i>
                </a>
                <a
                  href="#"
                  className="w-10 h-10 bg-orange-500 rounded-full flex items-center justify-center hover:bg-orange-600 transition-colors"
                >
                  <i className="fab fa-instagram text-white"></i>
                </a>
              </div>
            </div>
          </div>
          <div className="border-t border-gray-600 pt-5 text-center">
            <p className="text-gray-400">
              © 2025 PharmaCare. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;
