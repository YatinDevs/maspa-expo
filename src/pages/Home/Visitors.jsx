import React from "react";
import { motion } from "framer-motion";
import { FaUserTie, FaUniversity, FaBuilding, FaGlobe } from "react-icons/fa";

const Visitors = () => {
  const visitorTypes = [
    {
      icon: <FaUserTie />,
      title: "Solar Manufacturing Professionals",
      description: "Plant Heads, Procurement, Engineers, R&D",
    },
    {
      icon: <FaUniversity />,
      title: "Government & PSU Officials",
      description: "MNRE, SECI, State Nodal Agencies, DISCOMs",
    },
    {
      icon: <FaBuilding />,
      title: "Investors & Financiers",
      description: "Banks, NBFCs, PE/VC Funds, Project Financiers",
    },
    {
      icon: <FaGlobe />,
      title: "International Delegations",
      description: "Trade Bodies, Embassies, Foreign Manufacturers",
    },
  ];

  return (
    <section id="visitors" className="py-20 px-4 bg-white">
      <div className="container mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-[#005aa8] mb-4">
            Who Should Visit?
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Exhibition for entire solar manufacturing value chain professionals
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {visitorTypes.map((type, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="text-center"
            >
              <div className="bg-blue-50 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4">
                <div className="text-3xl text-[#ed6605]">{type.icon}</div>
              </div>
              <h3 className="text-xl font-bold text-[#005aa8] mb-2">
                {type.title}
              </h3>
              <p className="text-gray-600">{type.description}</p>
            </motion.div>
          ))}
        </div>

        <div className="bg-gray-50 p-8 rounded-2xl">
          <h3 className="text-2xl font-bold text-[#005aa8] mb-6 text-center">
            What You'll Experience
          </h3>
          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <ul className="space-y-4">
                {[
                  "Live machinery demonstrations",
                  "Raw material innovations",
                  "Make in India Pavilion",
                  "Interactive workshops",
                ].map((item, index) => (
                  <li key={index} className="flex items-center">
                    <div className="w-2 h-2 bg-[#ed6605] rounded-full mr-3"></div>
                    <span className="text-gray-700">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <ul className="space-y-4">
                {[
                  "Technology masterclasses",
                  "Factory tour simulations",
                  "B2B meetings",
                  "Startup showcase",
                ].map((item, index) => (
                  <li key={index} className="flex items-center">
                    <div className="w-2 h-2 bg-[#ed6605] rounded-full mr-3"></div>
                    <span className="text-gray-700">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Visitors;
