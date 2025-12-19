import React from "react";
import { motion } from "framer-motion";
import { FaSolarPanel, FaUsers, FaBuilding, FaChartLine } from "react-icons/fa";

const AboutExpo = () => {
  const stats = [
    { icon: <FaSolarPanel />, value: "200+", label: "Exhibitors" },
    { icon: <FaUsers />, value: "10,000+", label: "Visitors" },
    { icon: <FaBuilding />, value: "50+", label: "Countries" },
    { icon: <FaChartLine />, value: "$500M+", label: "Business Generated" },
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
            <h2 className="text-4xl md:text-5xl font-bold text-[#005aa8] mb-6">
              About MASMA Expo
            </h2>
            <p className="text-lg text-gray-700 mb-6">
              MASMA Expo is India's largest and most influential solar energy
              exhibition, bringing together industry leaders, innovators, and
              stakeholders from across the globe.
            </p>
            <p className="text-lg text-gray-700 mb-8">
              Our mission is to accelerate the adoption of solar energy by
              creating a platform for knowledge exchange, business networking,
              and showcasing cutting-edge technologies.
            </p>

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
                Why Exhibit?
              </h3>
              <ul className="space-y-4">
                {[
                  "Showcase products to key decision-makers",
                  "Network with industry leaders",
                  "Generate qualified leads",
                  "Launch new products",
                  "Gain market insights",
                  "Build brand awareness",
                ].map((item, index) => (
                  <li key={index} className="flex items-center text-white">
                    <div className="w-2 h-2 bg-yellow-400 rounded-full mr-3"></div>
                    {item}
                  </li>
                ))}
              </ul>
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
