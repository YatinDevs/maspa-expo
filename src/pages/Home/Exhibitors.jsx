import React from "react";
import { motion } from "framer-motion";
import { FaIndustry, FaTools, FaLightbulb, FaShieldAlt } from "react-icons/fa";

const Exhibitors = () => {
  const categories = [
    {
      icon: <FaIndustry />,
      title: "Solar Panel Manufacturers",
      companies: "SunPower, First Solar, Jinko Solar, Trina Solar",
    },
    {
      icon: <FaTools />,
      title: "Inverter & Balance of System",
      companies: "SMA, Fronius, Huawei, Sungrow",
    },
    {
      icon: <FaLightbulb />,
      title: "EPC & Project Developers",
      companies: "Sterling & Wilson, Tata Power, Adani Solar",
    },
    {
      icon: <FaShieldAlt />,
      title: "Quality & Testing Agencies",
      companies: "UL, TÜV, DNV, Bureau of Indian Standards",
    },
  ];

  return (
    <section id="exhibitors" className="py-20 px-4 bg-gray-50">
      <div className="container mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-[#005aa8] mb-4">
            Featured Exhibitors
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Join leading companies showcasing the latest in solar technology and
            innovation
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {categories.map((category, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-white p-6 rounded-xl shadow-md hover:shadow-xl transition-shadow"
            >
              <div className="text-4xl text-[#ed6605] mb-4">
                {category.icon}
              </div>
              <h3 className="text-xl font-bold text-[#005aa8] mb-3">
                {category.title}
              </h3>
              <p className="text-gray-600">{category.companies}</p>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="bg-gradient-to-r from-[#005aa8] to-[#ed6605] p-8 rounded-2xl text-center"
        >
          <h3 className="text-2xl font-bold text-white mb-4">
            Ready to Showcase Your Products?
          </h3>
          <p className="text-white/90 mb-6">
            Secure your booth space today and connect with thousands of
            potential customers
          </p>
          <button
            onClick={() => window.openRegistrationForm?.()}
            className="bg-white text-[#005aa8] font-bold px-8 py-3 rounded-full hover:bg-gray-100 transition-colors"
          >
            Book Your Booth
          </button>
        </motion.div>
      </div>
    </section>
  );
};

export default Exhibitors;
