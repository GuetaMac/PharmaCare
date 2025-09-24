import React, { useState, useEffect } from "react";
import {
  Search,
  ShoppingCart,
  Heart,
  User,
  LogOut,
  Phone,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Truck,
  Leaf,
  Shield,
  Plus,
  Check,
  Star,
  Facebook,
  Twitter,
  Instagram,
  Linkedin,
  MapPin,
  Mail,
  List,
  Activity,
  Package,
  Pill,
} from "lucide-react";

const Customer = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [cartCount, setCartCount] = useState(0);
  const [wishlistCount, setWishlistCount] = useState(0);
  const [searchQuery, setSearchQuery] = useState("");
  const [userName] = useState("John Doe"); // Simulated user session
  const [autoplay, setAutoplay] = useState(true);
  const [showNavButtons, setShowNavButtons] = useState(true);

  const slides = [
    {
      title: "Don't miss amazing health deals",
      description:
        "Get your medicines delivered safely to your doorstep. Professional pharmacy services with competitive prices and expert consultation.",
      buttonText: "Shop Now",
      buttonIcon: <ShoppingCart className="w-4 h-4" />,
      products: [
        { label: "PRESCRIPTION", name: "Medicine Delivery" },
        { label: "HEALTH", name: "Wellness Products" },
      ],
    },
    {
      title: "Fast, reliable home delivery",
      description:
        "Order prescription and OTC medicines online and get them delivered quickly with real-time updates.",
      buttonText: "Track Delivery",
      buttonIcon: <Truck className="w-4 h-4" />,
      products: [
        { label: "EXPRESS", name: "Same-day Service" },
        { label: "SAFE", name: "Verified Pharmacists" },
      ],
    },
    {
      title: "Save more on wellness",
      description:
        "Explore vitamins, supplements, and health essentials at great prices curated by experts.",
      buttonText: "Browse Wellness",
      buttonIcon: <Heart className="w-4 h-4" />,
      products: [
        { label: "VITAMINS", name: "Daily Essentials" },
        { label: "OFFERS", name: "Weekly Deals" },
      ],
    },
  ];

  const banners = [
    {
      title: "Prescription Medicines",
      subtitle: "Expert Consultation",
      description: "Get professional advice from our licensed pharmacists",
      discount: "Up to 20% OFF",
      buttonText: "Shop Now",
      icon: <Activity className="w-12 h-12" />,
      bgClass: "bg-gradient-to-br from-teal-500 to-teal-600 text-white",
    },
    {
      title: "You're Invited to our",
      subtitle: "FREE DELIVERY",
      description: "Opening",
      discount: "Today",
      buttonText: "Learn More",
      icon: <Truck className="w-12 h-12" />,
      bgClass: "bg-gradient-to-br from-green-300 to-green-400 text-gray-800",
    },
    {
      title: "Health & Wellness",
      subtitle: "Save 50%",
      description: "Fresh & Organic Supplements",
      discount: "Limited Time",
      buttonText: "Shop Now",
      icon: <Leaf className="w-12 h-12" />,
      bgClass: "bg-gradient-to-br from-yellow-300 to-orange-300 text-gray-800",
    },
  ];

  const quickActions = [
    {
      icon: <Pill className="w-10 h-10" />,
      title: "Pre-Order Medicines",
      description:
        "Upload your prescription and get medicines delivered to your doorstep",
    },
    {
      icon: <List className="w-10 h-10" />,
      title: "My Orders",
      description: "Track your orders and view order history",
    },
    {
      icon: <User className="w-10 h-10" />,
      title: "Update Profile",
      description: "Manage your personal information and preferences",
    },
    {
      icon: <Phone className="w-10 h-10" />,
      title: "Contact Support",
      description: "Get help from our pharmacy experts",
    },
  ];

  // Auto-slide functionality
  useEffect(() => {
    if (!autoplay) return;

    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000);

    return () => clearInterval(interval);
  }, [autoplay, slides.length]);

  // Hide navigation buttons after inactivity
  useEffect(() => {
    let timer;
    const hideButtons = () => {
      setShowNavButtons(false);
    };

    const showButtons = () => {
      setShowNavButtons(true);
      clearTimeout(timer);
      timer = setTimeout(hideButtons, 2000);
    };

    showButtons();
    return () => clearTimeout(timer);
  }, [currentSlide]);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      alert(`Searching for: ${searchQuery}`);
    }
  };

  const handleAddToCart = () => {
    setCartCount((prev) => prev + 1);
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-white shadow-md">
        {/* Top Header */}
        <div className="border-b border-gray-100">
          <div className="max-w-7xl mx-auto px-4">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 items-center py-3">
              {/* Logo */}
              <div className="flex items-center gap-3 justify-center md:justify-start">
                <div className="w-10 h-10 bg-teal-500 rounded-lg flex items-center justify-center">
                  <Activity className="w-6 h-6 text-white" />
                </div>
                <span className="text-xl font-bold text-teal-500">
                  PharmaCare
                </span>
              </div>

              {/* Search */}
              <div className="col-span-2 flex gap-3">
                <button className="flex items-center justify-between px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-100 transition-colors">
                  ALL CATEGORIES
                  <ChevronDown className="w-4 h-4 ml-2" />
                </button>
                <div className="flex flex-1 bg-gray-50 rounded-full overflow-hidden">
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="I'm searching for..."
                    onKeyPress={(e) => e.key === "Enter" && handleSearch(e)}
                    className="flex-1 px-4 py-2.5 bg-transparent border-none outline-none text-sm"
                  />
                  <button
                    onClick={handleSearch}
                    className="px-4 py-2.5 bg-teal-500 text-white hover:bg-teal-600 transition-colors"
                  >
                    <Search className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Support & Actions */}
              <div className="flex items-center justify-center md:justify-end gap-4">
                <div className="hidden md:block text-right">
                  <div className="font-bold text-gray-900">+91 78785 35701</div>
                  <div className="text-xs text-gray-500">Support 24/7</div>
                </div>

                <div className="flex items-center gap-2">
                  <div className="flex items-center gap-2 text-gray-700">
                    <User className="w-4 h-4 text-teal-500" />
                    <span className="hidden sm:inline text-sm font-medium">
                      {userName}
                    </span>
                  </div>

                  <button className="relative p-2 hover:bg-gray-50 rounded-full transition-colors">
                    <Heart className="w-5 h-5 text-gray-600" />
                    {wishlistCount > 0 && (
                      <span className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 text-white text-xs rounded-full flex items-center justify-center">
                        {wishlistCount}
                      </span>
                    )}
                  </button>

                  <button className="relative p-2 hover:bg-gray-50 rounded-full transition-colors">
                    <ShoppingCart className="w-5 h-5 text-gray-600" />
                    {cartCount > 0 && (
                      <span className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 text-white text-xs rounded-full flex items-center justify-center">
                        {cartCount}
                      </span>
                    )}
                  </button>

                  <button className="p-2 hover:bg-red-50 rounded-full transition-colors text-red-500">
                    <LogOut className="w-5 h-5" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Navigation */}
        <nav className="bg-white">
          <div className="max-w-7xl mx-auto px-4">
            <div className="flex items-center justify-center py-3">
              <ul className="flex flex-wrap items-center gap-8 text-sm font-medium">
                {[
                  "Deals Today",
                  "Special Prices",
                  "Fresh",
                  "Frozen",
                  "Demos",
                  "Shop",
                  "Blog",
                  "Pages",
                  "Brand",
                ].map((item) => (
                  <li key={item}>
                    <a
                      href="#"
                      className="text-gray-700 hover:text-teal-500 transition-colors"
                    >
                      {item}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </nav>
      </header>

      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-green-50 to-blue-50 py-16 overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div
            className="w-full h-full"
            style={{
              backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%2314b8a6' fill-opacity='0.3'%3E%3Ccircle cx='30' cy='30' r='2'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
            }}
          />
        </div>

        <div className="max-w-7xl mx-auto px-4 relative z-10">
          <div
            className="relative"
            onMouseEnter={() => setAutoplay(false)}
            onMouseLeave={() => setAutoplay(true)}
          >
            <div className="overflow-hidden">
              <div
                className="flex transition-transform duration-500 ease-out"
                style={{ transform: `translateX(-${currentSlide * 100}%)` }}
              >
                {slides.map((slide, index) => (
                  <div key={index} className="w-full flex-shrink-0">
                    <div className="flex flex-col lg:flex-row items-center gap-12">
                      <div className="flex-1 text-center lg:text-left">
                        <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
                          {slide.title.includes("health deals") ? (
                            <>
                              Don't miss amazing{" "}
                              <span className="text-teal-500 italic">
                                health deals
                              </span>
                            </>
                          ) : (
                            slide.title
                          )}
                        </h1>
                        <p className="text-lg text-gray-600 mb-8 max-w-lg">
                          {slide.description}
                        </p>
                        <button className="inline-flex items-center gap-3 bg-teal-500 text-white px-8 py-4 rounded-full font-semibold hover:bg-teal-600 transform hover:-translate-y-1 transition-all duration-200 shadow-lg hover:shadow-xl">
                          {slide.buttonIcon}
                          {slide.buttonText}
                        </button>
                      </div>

                      <div className="flex-1 flex justify-center">
                        <div className="flex gap-6">
                          {slide.products.map((product, prodIndex) => (
                            <div
                              key={prodIndex}
                              className={`bg-white/90 backdrop-blur-sm p-6 rounded-xl shadow-lg border border-white/20 text-center transform ${
                                prodIndex === 0 ? "-rotate-3" : "rotate-3 mt-6"
                              } hover:rotate-0 transition-transform duration-300`}
                            >
                              <div className="inline-block bg-teal-500 text-white px-4 py-1 rounded-full text-xs font-bold mb-3">
                                {product.label}
                              </div>
                              <div className="font-semibold text-gray-800 text-sm">
                                {product.name}
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Navigation Buttons */}
            <button
              onClick={prevSlide}
              className={`absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/90 hover:bg-white rounded-full shadow-lg flex items-center justify-center transition-all duration-300 ${
                showNavButtons ? "opacity-100" : "opacity-0 pointer-events-none"
              }`}
            >
              <ChevronLeft className="w-5 h-5 text-gray-600" />
            </button>

            <button
              onClick={nextSlide}
              className={`absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/90 hover:bg-white rounded-full shadow-lg flex items-center justify-center transition-all duration-300 ${
                showNavButtons ? "opacity-100" : "opacity-0 pointer-events-none"
              }`}
            >
              <ChevronRight className="w-5 h-5 text-gray-600" />
            </button>

            {/* Indicators */}
            <div className="flex justify-center gap-3 mt-8">
              {slides.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentSlide(index)}
                  className={`w-3 h-3 rounded-full transition-colors ${
                    index === currentSlide ? "bg-teal-500" : "bg-gray-300"
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Promotional Banners */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {banners.map((banner, index) => (
              <div
                key={index}
                className={`${banner.bgClass} rounded-xl p-8 relative overflow-hidden transform hover:-translate-y-2 transition-all duration-300 cursor-pointer`}
              >
                <div className="flex items-center justify-between">
                  <div className="flex-1">
                    <h3 className="text-lg font-medium mb-1">{banner.title}</h3>
                    <h2 className="text-3xl font-bold mb-2">
                      {banner.subtitle}
                    </h2>
                    <p className="mb-2">{banner.description}</p>
                    <div
                      className={`inline-block px-3 py-1 rounded-full text-sm font-bold mb-4 ${
                        banner.discount === "Today"
                          ? "bg-white/20"
                          : "bg-red-500 text-white"
                      }`}
                    >
                      {banner.discount}
                    </div>
                    <button className="block bg-white/20 border-2 border-white/30 px-6 py-2 rounded-full font-semibold hover:bg-white/30 transition-colors">
                      {banner.buttonText}
                    </button>
                  </div>
                  <div className="opacity-30">{banner.icon}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Our Featured Products
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto mb-8">
              Discover our carefully selected range of medicines and health
              products for your wellness needs.
            </p>
            <button className="inline-flex items-center gap-2 border-2 border-teal-500 text-teal-500 px-6 py-3 rounded-full font-semibold hover:bg-teal-500 hover:text-white transform hover:-translate-y-1 transition-all duration-200">
              <ShoppingCart className="w-4 h-4" />
              View All Products
            </button>
          </div>

          <div className="text-center py-16">
            <Activity className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <div className="text-xl font-semibold text-gray-500 mb-2">
              No Featured Products
            </div>
            <div className="text-gray-400">
              Products will appear here once added in Product Details
            </div>
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="py-20 bg-gradient-to-br from-green-50 to-blue-50 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div
            className="w-full h-full"
            style={{
              backgroundImage: `url("data:image/svg+xml,%3Csvg width='40' height='40' viewBox='0 0 40 40' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='%2314b8a6' fill-opacity='0.3'%3E%3Cpath d='M20 10 Q25 15 20 20 Q15 15 20 10'/%3E%3C/g%3E%3C/svg%3E")`,
            }}
          />
        </div>

        <div className="max-w-7xl mx-auto px-4 relative z-10">
          <div className="flex flex-col lg:flex-row items-center gap-12">
            <div className="flex-1 flex justify-center">
              <div className="space-y-4">
                {[
                  {
                    icon: <Activity className="w-6 h-6" />,
                    text: "Prescription Medicines",
                  },
                  {
                    icon: <Heart className="w-6 h-6" />,
                    text: "Health Supplements",
                  },
                  {
                    icon: <Shield className="w-6 h-6" />,
                    text: "100% SAFE & SECURE",
                  },
                ].map((item, index) => (
                  <div
                    key={index}
                    className="flex items-center gap-4 bg-white/90 backdrop-blur-sm px-6 py-4 rounded-xl shadow-lg"
                  >
                    <div className="text-teal-500">{item.icon}</div>
                    <span className="font-semibold text-gray-800">
                      {item.text}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex-1 text-center lg:text-left">
              <div className="text-sm text-gray-600 uppercase tracking-wide mb-3">
                Top Health Savings
              </div>
              <h2 className="text-4xl font-bold text-gray-900 mb-6">
                Naturally Good{" "}
                <span className="text-teal-500 italic">For You</span>
              </h2>
              <p className="text-lg text-gray-600 mb-8">
                Experience the best in pharmaceutical care with our
                comprehensive range of medicines, health products, and
                professional consultation services.
              </p>
              <button className="inline-flex items-center gap-3 bg-teal-500 text-white px-8 py-4 rounded-full font-semibold hover:bg-teal-600 transform hover:-translate-y-1 transition-all duration-200 shadow-lg hover:shadow-xl">
                <ShoppingCart className="w-5 h-5" />
                Start Shopping
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Quick Actions */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {quickActions.map((action, index) => (
              <a
                key={index}
                href="#"
                className="bg-white p-8 rounded-xl text-center hover:shadow-xl transform hover:-translate-y-2 transition-all duration-300 border border-gray-100 group"
              >
                <div className="text-teal-500 mb-6 group-hover:scale-110 transition-transform duration-200">
                  {action.icon}
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">
                  {action.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {action.description}
                </p>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-16">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
            <div>
              <h3 className="text-xl font-bold text-teal-400 mb-6">
                PharmaCare
              </h3>
              <p className="text-gray-300 mb-6 leading-relaxed">
                Your trusted partner in health and wellness. We provide quality
                medicines and health products with professional consultation.
              </p>
              <div className="space-y-2 text-sm text-gray-300">
                <div className="flex items-center gap-3">
                  <Phone className="w-4 h-4 text-teal-400" />
                  +91 78785 35701
                </div>
                <div className="flex items-center gap-3">
                  <Mail className="w-4 h-4 text-teal-400" />
                  pharmacy@example.com
                </div>
                <div className="flex items-center gap-3">
                  <MapPin className="w-4 h-4 text-teal-400" />
                  123 Health Street, Medical City
                </div>
              </div>
            </div>

            <div>
              <h4 className="text-lg font-semibold text-teal-400 mb-6">
                Quick Links
              </h4>
              <ul className="space-y-3">
                {[
                  "Prescriptions",
                  "Health Products",
                  "Vitamins & Supplements",
                  "First Aid",
                  "Contact Us",
                ].map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="text-gray-300 hover:text-teal-400 transition-colors"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="text-lg font-semibold text-teal-400 mb-6">
                Customer Service
              </h4>
              <ul className="space-y-3">
                {[
                  "Order Tracking",
                  "Returns & Refunds",
                  "FAQ",
                  "Privacy Policy",
                  "Terms of Service",
                ].map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="text-gray-300 hover:text-teal-400 transition-colors"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="text-lg font-semibold text-teal-400 mb-6">
                Follow Us
              </h4>
              <p className="text-gray-300 mb-4">
                Stay connected for health tips and updates
              </p>
              <div className="flex gap-4">
                {[
                  { icon: <Facebook className="w-5 h-5" />, href: "#" },
                  { icon: <Twitter className="w-5 h-5" />, href: "#" },
                  { icon: <Instagram className="w-5 h-5" />, href: "#" },
                  { icon: <Linkedin className="w-5 h-5" />, href: "#" },
                ].map((social, index) => (
                  <a
                    key={index}
                    href={social.href}
                    className="w-10 h-10 bg-gray-800 hover:bg-teal-500 rounded-full flex items-center justify-center transition-colors"
                  >
                    {social.icon}
                  </a>
                ))}
              </div>
            </div>
          </div>

          <div className="pt-8 border-t border-gray-800 text-center text-gray-400">
            <p>
              &copy; 2024 PharmaCare. All rights reserved. | Licensed Pharmacy |
              Professional Healthcare Services
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Customer;
