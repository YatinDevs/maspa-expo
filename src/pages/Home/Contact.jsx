import React from "react";
import { motion } from "framer-motion";
import {
  FaPhone,
  FaEnvelope,
  FaMapMarkerAlt,
  FaClock,
  FaUsers,
  FaBuilding,
  FaLandmark,
} from "react-icons/fa";

const Contact = () => {
  return (
    <section id="contact" className="py-20 px-4 bg-gray-50">
      <div className="container mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-[#005aa8] mb-4">
            Contact MASMA
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Get in touch with the Maharashtra Solar Manufacturers Association
            for exhibition, sponsorship, and partnership opportunities
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12">
          {/* Contact Information Section */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="bg-white p-8 rounded-2xl shadow-lg h-full">
              <h3 className="text-2xl font-bold text-[#005aa8] mb-6">
                Official Contact Details
              </h3>

              <div className="space-y-8">
                {/* Head Office Address */}
                <div className="flex items-start gap-4">
                  <div className="text-[#ed6605] text-xl mt-1">
                    <FaLandmark />
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-800">Head Office</h4>
                    <p className="text-gray-600 mt-1">
                      D-93, 4th Floor, K K Market,
                      <br />
                      Near Shankar Maharaj Math,
                      <br />
                      Pune-Satara Road, Dhankawadi,
                      <br />
                      Pune - 411043, Maharashtra
                    </p>
                  </div>
                </div>

                {/* Contact Numbers */}
                <div className="flex items-start gap-4">
                  <div className="text-[#ed6605] text-xl mt-1">
                    <FaPhone />
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-800">Contact Numbers</h4>
                    <div className="mt-2 space-y-2">
                      <p className="text-gray-600">+91 899 931 6256</p>
                      <p className="text-gray-600">+91 930 916 7947</p>
                      <p className="text-gray-600">+91 982 256 1464</p>
                    </div>
                  </div>
                </div>

                {/* Email & Website */}
                <div className="flex items-start gap-4">
                  <div className="text-[#ed6605] text-xl mt-1">
                    <FaEnvelope />
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-800">Email & Website</h4>
                    <div className="mt-2 space-y-2">
                      <p className="text-gray-600">info@masma.in</p>
                      <p className="text-gray-600">
                        <a
                          href="https://www.masma.in"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-[#005aa8] hover:underline"
                        >
                          www.masma.in
                        </a>
                      </p>
                    </div>
                  </div>
                </div>

                {/* Expo Venue & Dates */}
                <div className="flex items-start gap-4">
                  <div className="text-[#ed6605] text-xl mt-1">
                    <FaMapMarkerAlt />
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-800">Expo 2026 Venue</h4>
                    <p className="text-gray-600 mt-1">
                      <span className="font-semibold">
                        New Agriculture College Ground
                      </span>
                      <br />
                      Shivaji Nagar, Pune 411005
                      <br />
                      <span className="font-semibold">13-15 February 2026</span>
                      <br />
                      10:00 AM to 06:00 PM
                    </p>
                  </div>
                </div>

                {/* Organization Info */}
                <div className="flex items-start gap-4">
                  <div className="text-[#ed6605] text-xl mt-1">
                    <FaBuilding />
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-800">About MASMA</h4>
                    <p className="text-gray-600 text-sm mt-1">
                      Run by a 25-year-old non-profit Trust, MASMA is
                      Maharashtra's apex body for solar manufacturers, promoting
                      renewable energy adoption through awareness, education,
                      and ethical practices.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Contact Form Section */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="bg-white p-8 rounded-2xl shadow-lg"
          >
            <h3 className="text-2xl font-bold text-[#005aa8] mb-6">
              Send Your Inquiry
            </h3>

            <form className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-gray-700 mb-2">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#005aa8] focus:border-transparent"
                    placeholder="Enter your name"
                  />
                </div>

                <div>
                  <label className="block text-gray-700 mb-2">
                    Company Name *
                  </label>
                  <input
                    type="text"
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#005aa8] focus:border-transparent"
                    placeholder="Enter company name"
                  />
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-gray-700 mb-2">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#005aa8] focus:border-transparent"
                    placeholder="Enter your email"
                  />
                </div>

                <div>
                  <label className="block text-gray-700 mb-2">
                    Phone Number *
                  </label>
                  <input
                    type="tel"
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#005aa8] focus:border-transparent"
                    placeholder="Enter phone number"
                  />
                </div>
              </div>

              <div>
                <label className="block text-gray-700 mb-2">
                  I am interested in *
                </label>
                <select
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#005aa8] focus:border-transparent"
                >
                  <option value="">Select an option</option>
                  <option value="exhibition">Exhibition Stall Booking</option>
                  <option value="sponsorship">Sponsorship Opportunities</option>
                  <option value="visitor">Visitor Registration</option>
                  <option value="membership">MASMA Membership</option>
                  <option value="partnership">Partnership/Association</option>
                  <option value="training">Training & Workshops</option>
                  <option value="other">Other Inquiry</option>
                </select>
              </div>

              <div>
                <label className="block text-gray-700 mb-2">
                  Specific Category (if applicable)
                </label>
                <select className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#005aa8] focus:border-transparent">
                  <option value="">Select category</option>
                  <option value="pv-modules">PV Modules</option>
                  <option value="inverters">Inverters</option>
                  <option value="water-heater">Water Heater</option>
                  <option value="structure">Structure</option>
                  <option value="bos">Balance of System (BOS)</option>
                  <option value="pv-epc">PV-EPC</option>
                  <option value="battery">Li-ion Battery</option>
                  <option value="ev">Electrical Vehicle</option>
                  <option value="green-hydrogen">Green Hydrogen</option>
                  <option value="bess">Battery Energy Storage Systems</option>
                  <option value="wind">Wind Energy</option>
                  <option value="finance">Finance & Consultancy</option>
                </select>
              </div>

              <div>
                <label className="block text-gray-700 mb-2">
                  Your Message *
                </label>
                <textarea
                  rows="4"
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#005aa8] focus:border-transparent"
                  placeholder="Please provide details of your inquiry..."
                ></textarea>
              </div>

              <button
                type="submit"
                className="w-full bg-gradient-to-r from-[#005aa8] to-[#ed6605] text-white font-bold py-3 rounded-lg hover:opacity-90 transition-opacity"
              >
                Submit Inquiry
              </button>
            </form>
          </motion.div>
        </div>

        {/* Additional Information Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-16"
        >
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white p-6 rounded-xl shadow-md text-center">
              <div className="text-4xl text-[#ed6605] mb-4">
                <FaUsers />
              </div>
              <h4 className="text-xl font-bold text-[#005aa8] mb-3">
                Our Mission
              </h4>
              <p className="text-gray-600">
                Promoting renewable energy adoption through awareness,
                education, and connecting stakeholders on a neutral platform.
              </p>
            </div>

            <div className="bg-white p-6 rounded-xl shadow-md text-center">
              <div className="text-4xl text-[#ed6605] mb-4">
                <FaBuilding />
              </div>
              <h4 className="text-xl font-bold text-[#005aa8] mb-3">
                Non-Profit Trust
              </h4>
              <p className="text-gray-600">
                Run by a 25-year-old non-profit organization, focused on mission
                rather than commercial interests.
              </p>
            </div>

            <div className="bg-white p-6 rounded-xl shadow-md text-center">
              <div className="text-4xl text-[#ed6605] mb-4">
                <FaClock />
              </div>
              <h4 className="text-xl font-bold text-[#005aa8] mb-3">
                Two Decades of Service
              </h4>
              <p className="text-gray-600">
                Serving Maharashtra's solar ecosystem since 2002, supporting
                both large companies and small manufacturers equally.
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Contact;
