import React from "react";
import { motion } from "framer-motion";
import {
  FaMapMarkerAlt,
  FaTrain,
  FaCar,
  FaHotel,
  FaWifi,
} from "react-icons/fa";

const Venue = () => {
  const facilities = [
    {
      icon: <FaWifi />,
      title: "High-speed WiFi",
      description: "Free internet access throughout",
    },
    {
      icon: <FaHotel />,
      title: "Accommodation",
      description: "Partner hotels nearby",
    },
    {
      icon: <FaCar />,
      title: "Parking",
      description: "Ample parking space available",
    },
    {
      icon: <FaTrain />,
      title: "Transport",
      description: "Connected by metro and buses",
    },
  ];

  return (
    <section id="venue" className="py-20 px-4 bg-white">
      <div className="container mx-auto max-w-6xl">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-4xl md:text-5xl font-bold text-[#005aa8] mb-6">
              Venue Information
            </h2>

            <div className="mb-8">
              <div className="flex items-start gap-4 mb-6">
                <div className="text-2xl text-[#ed6605] mt-1">
                  <FaMapMarkerAlt />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-gray-800 mb-2">
                    Bombay Exhibition Centre
                  </h3>
                  <p className="text-gray-600">
                    Nesco Complex, Off Western Express Highway,
                    <br />
                    Goregaon East, Mumbai, Maharashtra 400063
                  </p>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-6 mb-8">
              {facilities.map((facility, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="bg-blue-50 p-4 rounded-xl"
                >
                  <div className="text-2xl text-[#ed6605] mb-2">
                    {facility.icon}
                  </div>
                  <h4 className="font-bold text-gray-800">{facility.title}</h4>
                  <p className="text-sm text-gray-600">
                    {facility.description}
                  </p>
                </motion.div>
              ))}
            </div>

            <div className="bg-yellow-50 p-6 rounded-xl border border-yellow-100">
              <h4 className="font-bold text-gray-800 mb-3">How to Reach</h4>
              <ul className="space-y-2">
                <li className="flex items-center">
                  <div className="w-2 h-2 bg-[#ed6605] rounded-full mr-3"></div>
                  <span>Nearest Metro: Goregaon East (300m)</span>
                </li>
                <li className="flex items-center">
                  <div className="w-2 h-2 bg-[#ed6605] rounded-full mr-3"></div>
                  <span>Nearest Railway: Goregaon Station (2km)</span>
                </li>
                <li className="flex items-center">
                  <div className="w-2 h-2 bg-[#ed6605] rounded-full mr-3"></div>
                  <span>Distance from Airport: 10km (30 mins)</span>
                </li>
              </ul>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            <div className="bg-gray-800 rounded-2xl overflow-hidden shadow-2xl">
              {/* Replace with actual venue image */}
              <div className="h-64 bg-gradient-to-br from-[#005aa8] to-[#ed6605] flex items-center justify-center">
                <FaMapMarkerAlt className="text-white text-6xl opacity-50" />
              </div>
              <div className="p-6">
                <h3 className="text-2xl font-bold text-white mb-4">
                  Venue Map
                </h3>
                <div className="bg-white/10 p-4 rounded-lg">
                  <div className="grid grid-cols-3 gap-4 mb-4">
                    {[
                      "Hall A",
                      "Hall B",
                      "Hall C",
                      "Registration",
                      "Food Court",
                      "Parking",
                    ].map((area) => (
                      <div
                        key={area}
                        className="bg-white/20 p-2 rounded text-center text-white text-sm"
                      >
                        {area}
                      </div>
                    ))}
                  </div>
                  <button className="w-full bg-white text-[#005aa8] font-bold py-3 rounded-lg hover:bg-gray-100 transition-colors">
                    Download Floor Plan
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Venue;
