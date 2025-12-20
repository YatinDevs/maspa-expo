import React from "react";
import { motion } from "framer-motion";
import { FaIndustry, FaTools, FaLightbulb, FaShieldAlt } from "react-icons/fa";

const Exhibitors = () => {
  const categories = [
    {
      icon: <FaIndustry />,
      title: "Raw Material Suppliers",
      companies: "Wafer, Ingot, Glass, Backsheet & Junction Box Manufacturers",
    },
    {
      icon: <FaTools />,
      title: "Manufacturing Equipment",
      companies: "Cell Lines, Stringers, Layup, Lamination & Testing Machines",
    },
    {
      icon: <FaLightbulb />,
      title: "Balance of System",
      companies:
        "Inverters, Trackers, Mounting Structures, Cables & Connectors",
    },
    {
      icon: <FaShieldAlt />,
      title: "Quality & Testing",
      companies: "EL, Flash Testers, IV Testers, Damp Heat & PID Chambers",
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
            Who will Exhibit
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Exhibition will bring together the entire solar manufacturing value
            chain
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
            Exhibition Enquiries
          </h3>
          <p className="text-white/90 mb-6">
            Secure your booth space and meet 5,000+ quality B2B visitors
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
