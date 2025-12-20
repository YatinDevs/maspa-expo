import React from "react";
import { motion } from "framer-motion";
import {
  FaMapMarkerAlt,
  FaTrain,
  FaCar,
  FaBus,
  FaHotel,
  FaWifi,
  FaParking,
  FaPhone,
} from "react-icons/fa";

const Venue = () => {
  const facilities = [
    {
      icon: <FaParking />,
      title: "Ample Parking",
      description: "Large designated parking area",
    },
    {
      icon: <FaWifi />,
      title: "Free WiFi",
      description: "High-speed internet access",
    },
    {
      icon: <FaHotel />,
      title: "Accommodation",
      description: "Hotels & lodges nearby",
    },
    {
      icon: <FaCar />,
      title: "Easy Access",
      description: "Main road connectivity",
    },
  ];

  const transportOptions = [
    {
      icon: <FaBus />,
      title: "By Bus",
      description: "Shivaji Nagar Bus Stand (1 km) - PMPML buses available",
    },
    {
      icon: <FaTrain />,
      title: "By Train",
      description: "Pune Railway Station (4 km) - Auto/Taxi available",
    },
    {
      icon: <FaCar />,
      title: "By Car",
      description: "Well-connected via Pune-Satara Road & Shivaji Nagar area",
    },
    {
      icon: <FaMapMarkerAlt />,
      title: "Landmarks",
      description: "Near Agricultural College, Opposite Race Course",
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
                    New Agriculture College Ground
                  </h3>
                  <p className="text-gray-600">
                    Shivaji Nagar, Pune 05.
                    <br />
                    Maharashtra, India
                  </p>
                  <div className="mt-4 p-4 bg-blue-50 rounded-lg">
                    <h4 className="font-bold text-[#005aa8] mb-2">
                      Event Timing:
                    </h4>
                    <div className="space-y-1">
                      <p className="text-gray-700">
                        <span className="font-semibold">Dates:</span> 13-15
                        February 2026
                      </p>
                      <p className="text-gray-700">
                        <span className="font-semibold">Time:</span> 10:00 AM to
                        06:00 PM
                      </p>
                      <p className="text-gray-700">
                        <span className="font-semibold">Entry:</span> Open to
                        all industry professionals
                      </p>
                    </div>
                  </div>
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
              <h4 className="font-bold text-gray-800 mb-4 text-xl">
                Transportation Guide
              </h4>
              <div className="space-y-4">
                {transportOptions.map((transport, index) => (
                  <div key={index} className="flex items-start gap-3">
                    <div className="text-lg text-[#ed6605] mt-1">
                      {transport.icon}
                    </div>
                    <div>
                      <h5 className="font-semibold text-gray-800">
                        {transport.title}
                      </h5>
                      <p className="text-gray-600 text-sm">
                        {transport.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            {/* Google Maps Embed */}
            <div className="rounded-2xl overflow-hidden shadow-2xl mb-8">
              <div className="h-96 bg-gray-100 flex items-center justify-center">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d60509.6204962358!2d73.90175698884255!3d18.5807423698537!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bc2c0823d6a5c15%3A0xae72a627fbc5a8c6!2sNew%20Agriculture%20College%20Building%2C%20AGRICULTURE%20COLLEGE%2C%20Narveer%20Tanaji%20Wadi%2C%20Shivajinagar%2C%20Pune%2C%20Maharashtra%20411005!5e0!3m2!1sen!2sin!4v1766199682763!5m2!1sen!2sin"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="MASMA Expo Venue Location - New Agriculture College Ground, Pune"
                ></iframe>
              </div>
            </div>

            <div className="bg-white p-6 rounded-2xl shadow-lg border border-blue-100">
              <h3 className="text-2xl font-bold text-[#005aa8] mb-4">
                Key Advantages
              </h3>
              <div className="space-y-3 mb-6">
                {[
                  "Central Pune location with excellent connectivity",
                  "Spacious open ground for large exhibitions",
                  "Proven venue for previous MASMA exhibitions",
                  "Easy access from all parts of Pune city",
                  "Adequate infrastructure for exhibitions",
                  "Parking for 1000+ vehicles",
                ].map((advantage, index) => (
                  <div key={index} className="flex items-start">
                    <div className="w-2 h-2 bg-[#ed6605] rounded-full mr-3 mt-2"></div>
                    <span className="text-gray-700">{advantage}</span>
                  </div>
                ))}
              </div>

              <div className="bg-blue-50 p-4 rounded-lg border border-blue-100">
                <div className="flex items-center gap-3 mb-3">
                  <FaPhone className="text-[#ed6605]" />
                  <h4 className="font-bold text-gray-800">Venue Contact</h4>
                </div>
                <p className="text-sm text-gray-600 mb-2">
                  For venue-related queries or special arrangements:
                </p>
                <p className="font-medium text-gray-800">
                  MASMA Office: +91 899 931 6256
                </p>
                <button className="mt-4 w-full bg-[#005aa8] text-white font-bold py-3 rounded-lg hover:bg-[#004a8f] transition-colors">
                  Download Exhibition Map
                </button>
              </div>
            </div>

            <div className="absolute -bottom-6 -left-6 w-64 h-64 bg-yellow-100 rounded-2xl -z-10"></div>
            <div className="absolute -top-6 -right-6 w-48 h-48 bg-blue-100 rounded-2xl -z-10"></div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Venue;
