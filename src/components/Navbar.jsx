import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { HiMenuAlt3, HiX, HiChevronDown } from "react-icons/hi";
import {
  FaHome,
  FaInfoCircle,
  FaUsers,
  FaCalendarAlt,
  FaMapMarkerAlt,
  FaEnvelope,
} from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import { logo } from "../assets";

const navItems = [
  { name: "Expo", icon: <FaHome />, path: "/", isExternal: false },
  {
    name: "About Us",
    icon: <FaInfoCircle />,
    isExternal: false,
    dropdown: [
      { name: "About MASMA", path: "/about-masma", isExternal: false },
      { name: "Apex Body", path: "/apex-body", isExternal: false },
      {
        name: "Regional Chapter",
        path: "/regional-chapter",
        isExternal: false,
      },
      { name: "Associates", path: "/associates", isExternal: false },
    ],
  },
  {
    name: "For Visitors",
    icon: <FaUsers />,
    path: "https://masmaexpo.vercel.app/visitors",
    isExternal: true,
  },
  {
    name: "For Exhibitors",
    icon: <FaCalendarAlt />,
    path: "https://masmaexhibits.vercel.app/register",
    isExternal: true,
  },
  {
    name: "Login",
    icon: <FaMapMarkerAlt />,
    path: "https://masmaexhibits.vercel.app/login",
    isExternal: true,
  },
  {
    name: "Contact",
    icon: <FaEnvelope />,
    path: "/contact",
    isExternal: false,
  },
];

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState(null);
  const [scrolled, setScrolled] = useState(false);
  const dropdownRef = useRef(null);
  const navigate = useNavigate();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Smooth scroll function
  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      const offset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth",
      });
    }
    setIsOpen(false);
  };

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setActiveDropdown(null);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Handle navigation for both internal and external links
  const handleNavigation = (item) => {
    if (item.isExternal) {
      // Open external link in a new tab
      window.open(item.path, "_blank", "noopener,noreferrer");
    } else {
      // Use React Router for internal navigation
      navigate(item.path);
    }

    // Close mobile menu if open
    if (isOpen) setIsOpen(false);
    // Close dropdown if open
    setActiveDropdown(null);
  };

  return (
    <>
      {/* NAVBAR */}
      <motion.nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? "bg-white/90 backdrop-blur shadow-md"
            : "bg-white/70 backdrop-blur"
        }`}
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          {/* LOGO */}
          <motion.div
            className="flex items-center space-x-2 cursor-pointer"
            whileHover={{ scale: 1.05 }}
            onClick={() => scrollToSection("home")}
          >
            <img
              src={logo}
              alt="MASMA Expo Logo"
              className="h-18 w-full object-contain"
            />
          </motion.div>

          {/* DESKTOP MENU */}
          <div
            className="hidden md:flex items-center space-x-8"
            ref={dropdownRef}
          >
            {navItems.map((item) => (
              <div key={item.name} className="relative">
                {item.dropdown ? (
                  <>
                    <button
                      onClick={() =>
                        setActiveDropdown(
                          activeDropdown === item.name ? null : item.name
                        )
                      }
                      className="flex items-center gap-1 font-medium text-[#005aa8] hover:text-[#ed6605] transition-colors"
                    >
                      {item.icon}
                      {item.name}
                      <HiChevronDown
                        className={`transition-transform ${
                          activeDropdown === item.name ? "rotate-180" : ""
                        }`}
                      />
                    </button>

                    <AnimatePresence>
                      {activeDropdown === item.name && (
                        <motion.div
                          initial={{ opacity: 0, y: -10 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -10 }}
                          className="absolute top-full left-0 mt-2 w-56 bg-white rounded-xl shadow-lg border border-gray-100 z-50"
                        >
                          {item.dropdown.map((sub) => (
                            <button
                              key={sub.name}
                              onClick={() => handleNavigation(sub)}
                              className="w-full text-left px-4 py-3 hover:bg-blue-50 text-gray-700 hover:text-[#005aa8] text-sm transition-colors"
                            >
                              {sub.name}
                            </button>
                          ))}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </>
                ) : (
                  <button
                    onClick={() => handleNavigation(item)}
                    className="flex items-center gap-1 font-medium text-[#005aa8] hover:text-[#ed6605] transition-colors"
                  >
                    {item.icon}
                    {item.name}
                  </button>
                )}
              </div>
            ))}
          </div>

          {/* MOBILE MENU BUTTON */}
          <button
            className="md:hidden text-2xl text-[#005aa8]"
            onClick={() => setIsOpen(true)}
          >
            <HiMenuAlt3 />
          </button>
        </div>
      </motion.nav>

      {/* MOBILE SIDEBAR */}
      <AnimatePresence>
        {isOpen && (
          <>
            <motion.div
              className="fixed inset-0 bg-black/50 z-40"
              onClick={() => setIsOpen(false)}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            />

            <motion.div
              className="fixed top-0 right-0 h-full w-72 bg-white z-50 p-6 overflow-y-auto"
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
            >
              <div className="flex justify-between items-center mb-6">
                <div className="font-bold text-[#005aa8]">MASMA</div>
                <HiX
                  className="text-xl cursor-pointer text-[#005aa8]"
                  onClick={() => setIsOpen(false)}
                />
              </div>

              {navItems.map((item) => (
                <div key={item.name} className="mb-2">
                  {item.dropdown ? (
                    <>
                      <button
                        onClick={() =>
                          setActiveDropdown(
                            activeDropdown === item.name ? null : item.name
                          )
                        }
                        className="w-full flex justify-between items-center p-3 font-medium text-[#005aa8] hover:text-[#ed6605] transition-colors"
                      >
                        <span className="flex gap-2 items-center">
                          {item.icon}
                          {item.name}
                        </span>
                        <HiChevronDown
                          className={`transition-transform ${
                            activeDropdown === item.name ? "rotate-180" : ""
                          }`}
                        />
                      </button>

                      {activeDropdown === item.name && (
                        <div className="ml-6 border-l-2 border-blue-100 pl-2 my-2">
                          {item.dropdown.map((sub) => (
                            <button
                              key={sub.name}
                              onClick={() => {
                                handleNavigation(sub);
                                setIsOpen(false);
                              }}
                              className="w-full text-left p-2 text-sm text-gray-600 hover:text-[#005aa8] hover:bg-blue-50 rounded transition-colors"
                            >
                              {sub.name}
                            </button>
                          ))}
                        </div>
                      )}
                    </>
                  ) : (
                    <button
                      onClick={() => handleNavigation(item)}
                      className="w-full flex gap-2 items-center p-3 font-medium text-[#005aa8] hover:text-[#ed6605] transition-colors"
                    >
                      {item.icon}
                      {item.name}
                    </button>
                  )}
                </div>
              ))}
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
