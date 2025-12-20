import React from "react";
import { motion } from "framer-motion";
import {
  FaSolarPanel,
  FaUsers,
  FaBuilding,
  FaCalendarAlt,
} from "react-icons/fa";

const AboutExpo = () => {
  const stats = [
    { icon: <FaCalendarAlt />, value: "2002", label: "Serving Since" },
    { icon: <FaUsers />, value: "7th", label: "Edition" },
    { icon: <FaBuilding />, value: "25+", label: "Years Trust" },
    { icon: <FaSolarPanel />, value: "Multi-Sector", label: "Exhibition" },
  ];

  return (
    <section id="about" className="py-20 px-4 bg-white">
      <div className="container mx-auto max-w-6xl">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-xl  md:text-2xl font-bold text-[#005aa8] mb-6">
              MASMA: POWERING MAHARASHTRA'S SOLAR FUTURE SINCE 2002
            </h2>
            <p className="text-lg text-justify text-gray-700 mb-6">
              For over two decades, MASMA has been bringing together
              Maharashtra's solar manufacturers, installers, and service
              providers to strengthen the state's renewable energy ecosystem
              through collaboration.
            </p>
            <p className="text-lg text-justify text-gray-700 mb-8">
              In this vision, the upcoming MASMA Exhibition will unite key
              stakeholders on one platform to showcase new technologies, build
              partnerships, and accelerate the future of solar energy in
              Maharashtra.
            </p>

            <div className="mb-8 text-justify">
              <h3 className="text-2xl font-bold text-[#005aa8] mb-4">
                Our Role in the Industry:
              </h3>
              <ul className="grid grid-cols-1 md:grid-cols-2 gap-3 text-gray-700">
                <li className="flex items-start">
                  <div className="w-2 h-2 bg-[#ed6605] rounded-full mr-3 mt-2"></div>
                  Promoting renewable-energy adoption through awareness and
                  education
                </li>
                <li className="flex items-start">
                  <div className="w-2 h-2 bg-[#ed6605] rounded-full mr-3 mt-2"></div>
                  Connecting manufacturers, installers, policymakers, and
                  consumers
                </li>
                <li className="flex items-start">
                  <div className="w-2 h-2 bg-[#ed6605] rounded-full mr-3 mt-2"></div>
                  Simplifying government schemes and policy understanding
                </li>
                <li className="flex items-start">
                  <div className="w-2 h-2 bg-[#ed6605] rounded-full mr-3 mt-2"></div>
                  Run by a 25-year-old non-profit Trust, mission-focused
                </li>
                <li className="flex items-start">
                  <div className="w-2 h-2 bg-[#ed6605] rounded-full mr-3 mt-2"></div>
                  Supporting both large companies and small manufacturers
                  equally
                </li>
                <li className="flex items-start">
                  <div className="w-2 h-2 bg-[#ed6605] rounded-full mr-3 mt-2"></div>
                  Offering training sessions and technical workshops
                </li>
                <li className="flex items-start">
                  <div className="w-2 h-2 bg-[#ed6605] rounded-full mr-3 mt-2"></div>
                  Encouraging ethical practices and promoting Indian
                  manufacturers
                </li>
                <li className="flex items-start">
                  <div className="w-2 h-2 bg-[#ed6605] rounded-full mr-3 mt-2"></div>
                  Uplifting the renewable-energy ecosystem
                </li>
              </ul>
            </div>

            <div className="grid grid-cols-2 gap-6">
              {stats.map((stat, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="bg-blue-50 p-4 rounded-xl text-center"
                >
                  <div className="text-3xl text-[#ed6605] mb-2 flex justify-center">
                    {stat.icon}
                  </div>
                  <div className="text-3xl font-bold text-[#005aa8]">
                    {stat.value}
                  </div>
                  <div className="text-gray-600">{stat.label}</div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            <div className="bg-gradient-to-br from-[#005aa8] to-[#ed6605] p-8 rounded-2xl shadow-2xl">
              <h3 className="text-2xl font-bold text-white mb-4">
                MASMA RENEWABLE ENERGY EXPO 2026
              </h3>
              <div className="mb-6">
                <div className="text-4xl font-bold text-yellow-300 mb-2">
                  13-15 FEBRUARY 2026
                </div>
                <div className="text-lg text-white">10:00 AM to 06:00 PM</div>
                <div className="text-lg text-white mt-2">
                  New Agriculture College Ground, Shivaji Nagar, Pune 05.
                </div>
              </div>

              <div className="mb-6">
                <h4 className="text-xl font-bold text-white mb-3">
                  Exhibition Categories:
                </h4>
                <div className="grid grid-cols-2 gap-2 text-sm">
                  {[
                    "PV Modules",
                    "Inverters",
                    "Water Heater",
                    "Structure",
                    "Cookers",
                    "BOS",
                    "PV-EPC",
                    "Electrical Vehicle",
                    "Li-ion Battery",
                    "Earthing Material",
                    "Switchgear",
                    "Automation",
                    "Electrical Accessories",
                    "Green Hydrogen",
                    "Battery Storage",
                    "Bio-Mass",
                    "Fuel Cells",
                    "Geothermal",
                    "Wind Energy",
                    "Safety Equipment",
                    "Finance & Consultancy",
                    "Government Agency",
                  ].map((item, index) => (
                    <div key={index} className="flex items-center text-white">
                      <div className="w-1.5 h-1.5 bg-yellow-400 rounded-full mr-2"></div>
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-8 bg-white p-6 rounded-2xl shadow-lg border border-blue-100">
              <h4 className="text-xl font-bold text-[#005aa8] mb-4">
                Contact Information
              </h4>
              <div className="space-y-3 text-gray-700">
                <p>
                  <span className="font-semibold">HO:</span> D-93, 4th Floor, K
                  K Market,
                  <br />
                  Near Shankar Maharaj Math, Pune-Satara Road,
                  <br />
                  Dhankawadi, Pune-43
                </p>
                <p>
                  <span className="font-semibold">Phone:</span> +91 899 931 6256
                  / +91 930 916 7947 / +91 982 256 1464
                </p>
                <p>
                  <span className="font-semibold">Email:</span> info@masma.in
                </p>
                <p>
                  <span className="font-semibold">Website:</span> www.masma.in
                </p>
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

export default AboutExpo;
