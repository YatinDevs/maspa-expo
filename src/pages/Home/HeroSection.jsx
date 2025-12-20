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
import { masmaaug } from "../../assets";

const HeroSection = () => {
  const navigate = useNavigate();

  // Function to handle visitor registration - redirects to external URL
  const handleVisitorRegistration = () => {
    window.open("https://masmaexpo.vercel.app/visitors", "_blank");
  };

  // Function to handle exhibitor registration - redirects to external URL
  const handleExhibitorRegistration = () => {
    window.open("https://masmaexhibits.vercel.app/register", "_blank");
  };

  // Function to handle scroll to about section
  const scrollToAbout = () => {
    const aboutSection = document.getElementById("about");
    if (aboutSection) {
      aboutSection.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section id="home" className="relative min-h-screen overflow-hidden">
      <div className="flex flex-col lg:flex-row h-full pt-20">
        {/* Left Half: Background Image - Full height */}
        <div className="lg:w-1/2 relative h-[40vh] sm:h-[50vh] md:h-[60vh] lg:h-screen">
          <div className="absolute inset-0">
            <img
              src={masmaaug}
              alt="Solar Energy Exhibition"
              className="w-full h-full object-contain"
            />
            {/* Gradient Overlay for better text visibility on mobile */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/50 to-transparent lg:bg-gradient-to-r lg:from-black/80 lg:via-black/60 lg:to-transparent"></div>
          </div>

          {/* Scroll indicator for mobile - positioned at bottom */}
          <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 lg:hidden">
            <motion.div
              onClick={scrollToAbout}
              className="cursor-pointer flex flex-col items-center gap-1"
              animate={{ y: [0, 5, 0] }}
              transition={{ repeat: Infinity, duration: 2 }}
            >
              <div className="text-white/70 text-xs font-light tracking-wider">
                Scroll Down
              </div>
              <div className="bg-white/20 backdrop-blur-sm p-2 rounded-full">
                <FaArrowDown className="text-white text-sm" />
              </div>
            </motion.div>
          </div>
        </div>

        {/* Right Half: Text Content - Full height */}
        <div className="lg:w-1/2 relative bg-gradient-to-b lg:bg-gradient-to-l from-gray-900 via-gray-900 to-gray-950 flex items-center justify-center min-h-[60vh] sm:min-h-[50vh] md:min-h-[40vh] lg:min-h-screen py-12 lg:py-0 px-4 sm:px-6">
          <div className="w-full max-w-lg mx-auto px-2 sm:px-4">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="text-center lg:text-left"
            >
              {/* Badge */}
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="inline-block mb-6"
              >
                <div className="bg-gradient-to-r from-blue-500 to-[#ed6605] text-white px-4 py-1.5 sm:px-5 sm:py-2 rounded-full text-xs sm:text-sm font-semibold tracking-wider">
                  7th EDITION • OFFICIAL MASMA EXHIBITION
                </div>
              </motion.div>

              {/* Main Title */}
              <h1 className="text-2xl xs:text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-4 sm:mb-6 leading-tight">
                <span className="block">MASMA RENEWABLE</span>
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-300 to-[#ed6605]">
                  ENERGY EXPO
                </span>
              </h1>

              {/* Subtitle */}
              <p className="text-sm xs:text-base sm:text-lg md:text-xl text-white/90 mb-4 sm:mb-6 font-light tracking-wide">
                An Official MASMA Exhibition • 7th Edition
              </p>

              {/* Contact Info */}
              <div className="mb-4 sm:mb-6 px-1">
                <p className="text-white/80 text-xs xs:text-sm sm:text-base md:text-lg mb-1 sm:mb-2">
                  +91 899 931 6256 / +91 930 916 7947 / +91 982 256 1464
                </p>
                <p className="text-white/80 text-xs xs:text-sm sm:text-base md:text-lg">
                  www.masma.in • info@masma.in
                </p>
              </div>

              {/* Event Details */}
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.4 }}
                className="flex flex-col space-y-3 sm:space-y-4 mb-6 sm:mb-8"
              >
                <div className="flex items-center justify-center lg:justify-start gap-3">
                  <div className="bg-white/10 backdrop-blur-lg p-2 sm:p-3 rounded-full flex-shrink-0">
                    <FaCalendarAlt className="text-white text-base sm:text-lg" />
                  </div>
                  <div className="text-left flex-1">
                    <p className="text-white font-semibold text-sm xs:text-base sm:text-lg md:text-xl">
                      13 14 15 FEBRUARY 2026
                    </p>
                    <p className="text-white/70 text-xs xs:text-sm md:text-base">
                      10:00 AM To 06:00 PM
                    </p>
                  </div>
                </div>

                <div className="flex items-center justify-center lg:justify-start gap-3">
                  <div className="bg-white/10 backdrop-blur-lg p-2 sm:p-3 rounded-full flex-shrink-0">
                    <FaMapMarkerAlt className="text-white text-base sm:text-lg" />
                  </div>
                  <div className="text-left flex-1">
                    <p className="text-white font-semibold text-sm xs:text-base sm:text-lg md:text-xl">
                      New Agriculture College Ground
                    </p>
                    <p className="text-white/70 text-xs xs:text-sm md:text-base">
                      Shivaji Nagar, Pune 05
                    </p>
                  </div>
                </div>
              </motion.div>

              {/* Organization Info */}
              <div className="mb-6 sm:mb-8 px-1">
                <p className="text-white/80 text-xs xs:text-sm sm:text-base md:text-lg">
                  By The Maharashtra Solar Manufacturers Association
                </p>
                <p className="text-white font-bold text-base xs:text-lg sm:text-xl md:text-2xl mt-1 sm:mt-2">
                  MASMA
                </p>
              </div>

              {/* CTA Buttons */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.6 }}
                className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center lg:justify-start"
              >
                {/* Visitor Registration Button */}
                <motion.button
                  onClick={handleVisitorRegistration}
                  className="group relative bg-gradient-to-r from-blue-600 to-blue-800 text-white font-bold px-4 py-2.5 sm:px-5 sm:py-3 md:px-6 md:py-3.5 rounded-full text-xs xs:text-sm sm:text-base md:text-lg overflow-hidden w-full sm:w-auto"
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                >
                  <div className="absolute inset-0 bg-gradient-to-r from-blue-500 to-blue-700 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  <div className="relative flex items-center justify-center gap-2 sm:gap-3">
                    <FaUser className="text-sm sm:text-base md:text-lg" />
                    <span>Register as Visitor</span>
                  </div>
                </motion.button>

                {/* Exhibitor Registration Button */}
                <motion.button
                  onClick={handleExhibitorRegistration}
                  className="group relative bg-gradient-to-r from-[#ed6605] to-orange-700 text-white font-bold px-4 py-2.5 sm:px-5 sm:py-3 md:px-6 md:py-3.5 rounded-full text-xs xs:text-sm sm:text-base md:text-lg overflow-hidden w-full sm:w-auto"
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                >
                  <div className="absolute inset-0 bg-gradient-to-r from-[#ff7b1c] to-orange-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  <div className="relative flex items-center justify-center gap-2 sm:gap-3">
                    <FaBuilding className="text-sm sm:text-base md:text-lg" />
                    <span>Register as Exhibitor</span>
                  </div>
                </motion.button>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Desktop-only scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1.5 }}
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2 hidden lg:block"
      >
        <motion.div
          onClick={scrollToAbout}
          className="cursor-pointer flex flex-col items-center gap-2"
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
        >
          <div className="text-white/70 text-sm font-light tracking-wider">
            Explore More
          </div>
          <div className="bg-white/20 backdrop-blur-lg p-3 rounded-full">
            <FaArrowDown className="text-white text-lg" />
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
};

export default HeroSection;
