import React from "react";
import { motion } from "framer-motion";
import { FaUserTie, FaUniversity, FaBuilding, FaGlobe } from "react-icons/fa";

const Visitors = () => {
  const visitorTypes = [
    {
      icon: <FaUserTie />,
      title: "Industry Professionals",
      description: "CEOs, Directors, Managers from solar companies",
    },
    {
      icon: <FaUniversity />,
      title: "Government Officials",
      description: "Policy makers, Energy department officials",
    },
    {
      icon: <FaBuilding />,
      title: "Corporate Buyers",
      description: "CSR heads, Sustainability managers from corporates",
    },
    {
      icon: <FaGlobe />,
      title: "International Delegates",
      description: "Foreign investors, Trade commissioners",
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
            Join thousands of professionals exploring solar innovations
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
                  "Live product demonstrations",
                  "Technology showcases",
                  "Innovation zones",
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
                  "Expert-led seminars",
                  "Networking sessions",
                  "B2B meetings",
                  "Startup pavilion",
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
