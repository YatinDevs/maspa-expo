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

const navItems = [
  { name: "Expo", icon: <FaHome />, path: "/" },
  {
    name: "About Us",
    icon: <FaInfoCircle />,
    dropdown: [
      { name: "About MASMA", path: "/about-masma" },
      { name: "Apex Body", path: "/apex-body" },
      { name: "Regional Chapter", path: "/regional-chapter" },
      { name: "Associates", path: "/associates" },
    ],
  },
  //{ name: "For Visitors", icon: <FaUsers />, path: "/visitors" },
  //{ name: "For Exhibitors", icon: <FaCalendarAlt />, path: "/schedule" },
  //{ name: "Venue", icon: <FaMapMarkerAlt />, path: "/venue" },
  { name: "Contact", icon: <FaEnvelope />, path: "/contact" },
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

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setActiveDropdown(null);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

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
          <div
            className="cursor-pointer text-xl font-bold text-[#005aa8]"
            onClick={() => navigate("/")}
          >
            MASMA
            <div className="text-xs text-gray-500">
              Renewable Energy Expo 2026
            </div>
          </div>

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
                      className="flex items-center gap-1 font-medium text-[#005aa8] hover:text-[#ed6605]"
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
                          className="absolute top-full left-0 mt-2 w-56 bg-white rounded-xl shadow-lg"
                        >
                          {item.dropdown.map((sub) => (
                            <button
                              key={sub.name}
                              onClick={() => {
                                navigate(sub.path);
                                setActiveDropdown(null);
                              }}
                              className="w-full text-left px-4 py-3 hover:bg-gray-50 text-sm"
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
                    onClick={() => navigate(item.path)}
                    className="flex items-center gap-1 font-medium text-[#005aa8] hover:text-[#ed6605]"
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
              className="fixed top-0 right-0 h-full w-72 bg-white z-50 p-6"
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
            >
              <div className="flex justify-between items-center mb-6">
                <div className="font-bold text-[#005aa8]">MASMA</div>
                <HiX
                  className="text-xl cursor-pointer"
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
                        className="w-full flex justify-between items-center p-3 font-medium"
                      >
                        <span className="flex gap-2 items-center">
                          {item.icon}
                          {item.name}
                        </span>
                        <HiChevronDown />
                      </button>

                      {activeDropdown === item.name &&
                        item.dropdown.map((sub) => (
                          <button
                            key={sub.name}
                            onClick={() => {
                              navigate(sub.path);
                              setIsOpen(false);
                            }}
                            className="ml-6 block p-2 text-sm text-gray-600"
                          >
                            {sub.name}
                          </button>
                        ))}
                    </>
                  ) : (
                    <button
                      onClick={() => {
                        navigate(item.path);
                        setIsOpen(false);
                      }}
                      className="w-full flex gap-2 items-center p-3 font-medium"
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
