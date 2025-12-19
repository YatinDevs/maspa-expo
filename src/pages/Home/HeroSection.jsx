import React from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import {
  FaCalendarAlt,
  FaMapMarkerAlt,
  FaArrowDown,
  FaUser,
  FaBuilding,
} from "react-icons/fa";

const HeroSection = () => {
  const navigate = useNavigate();

  // Function to handle visitor registration
  const handleVisitorRegistration = () => {
    navigate("/visitors");
  };

  // Function to handle exhibitor registration
  const handleExhibitorRegistration = () => {
    navigate("/register");
  };

  // Function to handle scroll to about section
  const scrollToAbout = () => {
    const aboutSection = document.getElementById("about");
    if (aboutSection) {
      aboutSection.scrollIntoView({ behavior: "smooth" });
    }
  };

  // Unsplash solar exhibition image - high quality
  const heroImage =
    "https://images.unsplash.com/photo-1497435334941-8c899ee9e8e9?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80";

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden py-40"
    >
      {/* Hero Background Image with Overlay */}
      <div className="absolute inset-0">
        <img
          src={heroImage}
          alt="Solar Energy Exhibition"
          className="w-full h-full object-cover"
        />
        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/40 to-transparent"></div>
        <div className="absolute inset-0 bg-gradient-to-r from-blue-900/30 to-[#ed6605]/30 mix-blend-overlay"></div>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            className="text-center"
          >
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="inline-block mb-8"
            >
              <div className="bg-gradient-to-r from-blue-500 to-[#ed6605] text-white px-6 py-2 rounded-full text-sm font-semibold tracking-wider">
                8th EDITION • INDIA'S LARGEST
              </div>
            </motion.div>

            {/* Main Title */}
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold text-white mb-6 leading-tight">
              <span className="block">MASMA</span>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-300 to-[#ed6605]">
                EXPO 2024
              </span>
            </h1>

            {/* Subtitle */}
            <p className="text-xl md:text-2xl text-white/90 mb-8 max-w-2xl mx-auto font-light tracking-wide">
              Where Solar Innovation Meets Global Business
            </p>

            {/* Event Details */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="flex flex-col md:flex-row items-center justify-center gap-4 mb-12"
            >
              <div className="flex items-center gap-3">
                <div className="bg-white/10 backdrop-blur-lg p-3 rounded-full">
                  <FaCalendarAlt className="text-white text-lg" />
                </div>
                <div className="text-left">
                  <p className="text-white font-semibold text-lg">
                    Dec 15-18, 2024
                  </p>
                  <p className="text-white/70 text-sm">Mumbai, India</p>
                </div>
              </div>

              <div className="hidden md:block w-px h-12 bg-white/30"></div>

              <div className="flex items-center gap-3">
                <div className="bg-white/10 backdrop-blur-lg p-3 rounded-full">
                  <FaMapMarkerAlt className="text-white text-lg" />
                </div>
                <div className="text-left">
                  <p className="text-white font-semibold text-lg">
                    Bombay Exhibition Centre
                  </p>
                  <p className="text-white/70 text-sm">
                    NESCO Complex, Goregaon
                  </p>
                </div>
              </div>
            </motion.div>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.6 }}
              className="flex flex-col sm:flex-row gap-4 justify-center mb-16 max-w-md mx-auto"
            >
              {/* Visitor Registration Button */}
              <motion.button
                onClick={handleVisitorRegistration}
                className="group relative bg-gradient-to-r from-blue-600 to-blue-800 text-white font-bold px-8 py-4 rounded-full text-lg overflow-hidden"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.98 }}
              >
                <div className="absolute inset-0 bg-gradient-to-r from-blue-500 to-blue-700 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                <div className="relative flex items-center justify-center gap-3">
                  <FaUser className="text-xl" />
                  <span>Visitor Pass</span>
                </div>
              </motion.button>

              {/* Exhibitor Registration Button */}
              <motion.button
                onClick={handleExhibitorRegistration}
                className="group relative bg-gradient-to-r from-[#ed6605] to-orange-700 text-white font-bold px-8 py-4 rounded-full text-lg overflow-hidden"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.98 }}
              >
                <div className="absolute inset-0 bg-gradient-to-r from-[#ff7b1c] to-orange-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                <div className="relative flex items-center justify-center gap-3">
                  <FaBuilding className="text-xl" />
                  <span>Book Stall</span>
                </div>
              </motion.button>
            </motion.div>
          </motion.div>

          {/* Scroll Down Indicator */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 1.5 }}
            className="absolute bottom-[-100px] left-1/2 transform -translate-x-1/2"
          >
            <motion.div
              onClick={scrollToAbout}
              className="cursor-pointer flex flex-col items-center gap-2"
              animate={{ y: [0, 10, 0] }}
              transition={{ repeat: Infinity, duration: 2 }}
            >
              <div className="text-white/60 text-sm font-light tracking-wider">
                Explore More
              </div>
              <div className="bg-white/20 backdrop-blur-lg p-3 rounded-full">
                <FaArrowDown className="text-white text-lg" />
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
