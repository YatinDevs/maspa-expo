import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  FaQuestionCircle,
  FaFileAlt,
  FaChevronDown,
  FaChevronUp,
} from "react-icons/fa";

const SolarGuide = () => {
  const [openFaq, setOpenFaq] = useState(null);
  const [activeTab, setActiveTab] = useState("faq");

  const faqs = [
    {
      question: "Who can visit MASMA Expo?",
      answer:
        "MASMA Expo is open to all industry professionals, government officials, investors, students, and anyone interested in solar energy. Registration is required for all attendees.",
    },
    {
      question: "What are the exhibition timings?",
      answer:
        "The exhibition is open from 10:00 AM to 6:00 PM on all four days. Conference sessions may have different timings as per the schedule.",
    },
    {
      question: "Is there parking available?",
      answer:
        "Yes, ample parking is available at the venue. We recommend carpooling or using public transport due to expected high attendance.",
    },
    {
      question: "Can I register at the venue?",
      answer:
        "Yes, on-site registration is available but we strongly recommend pre-registering online to avoid queues and get early bird discounts.",
    },
    {
      question: "Are there networking opportunities?",
      answer:
        "Yes, we have dedicated networking sessions, B2B meetings, and social events throughout the exhibition to facilitate business connections.",
    },
  ];

  const documents = [
    { title: "Exhibitor Manual", size: "2.4 MB" },
    { title: "Floor Plan", size: "1.8 MB" },
    { title: "Terms & Conditions", size: "0.8 MB" },
    { title: "Health & Safety Guidelines", size: "1.2 MB" },
  ];

  return (
    <section id="guide" className="py-20 px-4 bg-white">
      <div className="container mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-[#005aa8] mb-4">
            Solar Guide & FAQ
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Everything you need to know about MASMA Expo
          </p>
        </motion.div>

        {/* Tabs */}
        <div className="flex justify-center mb-8">
          <div className="inline-flex rounded-lg border border-gray-200 p-1">
            <button
              onClick={() => setActiveTab("faq")}
              className={`px-6 py-3 rounded-md font-medium transition-colors ${
                activeTab === "faq"
                  ? "bg-[#005aa8] text-white"
                  : "text-gray-600 hover:text-[#005aa8]"
              }`}
            >
              <FaQuestionCircle className="inline mr-2" />
              FAQs
            </button>
            <button
              onClick={() => setActiveTab("documents")}
              className={`px-6 py-3 rounded-md font-medium transition-colors ${
                activeTab === "documents"
                  ? "bg-[#005aa8] text-white"
                  : "text-gray-600 hover:text-[#005aa8]"
              }`}
            >
              <FaFileAlt className="inline mr-2" />
              Documents
            </button>
          </div>
        </div>

        {activeTab === "faq" ? (
          <div className="max-w-3xl mx-auto">
            <div className="space-y-4">
              {faqs.map((faq, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="border border-gray-200 rounded-xl overflow-hidden"
                >
                  <button
                    onClick={() => setOpenFaq(openFaq === index ? null : index)}
                    className="w-full p-6 text-left flex items-center justify-between hover:bg-gray-50 transition-colors"
                  >
                    <div className="flex items-start gap-4">
                      <div className="text-[#ed6605] mt-1">
                        <FaQuestionCircle />
                      </div>
                      <h3 className="font-bold text-gray-800">
                        {faq.question}
                      </h3>
                    </div>
                    <div className="text-[#ed6605]">
                      {openFaq === index ? <FaChevronUp /> : <FaChevronDown />}
                    </div>
                  </button>
                  {openFaq === index && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      className="px-6 pb-6"
                    >
                      <div className="pl-10 border-l-2 border-[#ed6605]">
                        <p className="text-gray-600">{faq.answer}</p>
                      </div>
                    </motion.div>
                  )}
                </motion.div>
              ))}
            </div>
          </div>
        ) : (
          <div className="max-w-3xl mx-auto">
            <div className="grid md:grid-cols-2 gap-6">
              {documents.map((doc, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="bg-gray-50 p-6 rounded-xl hover:bg-blue-50 transition-colors group"
                >
                  <div className="flex items-center justify-between mb-4">
                    <FaFileAlt className="text-3xl text-[#ed6605]" />
                    <span className="text-sm text-gray-500">{doc.size}</span>
                  </div>
                  <h3 className="font-bold text-gray-800 mb-2">{doc.title}</h3>
                  <button className="text-[#005aa8] font-medium hover:text-[#ed6605] transition-colors">
                    Download PDF →
                  </button>
                </motion.div>
              ))}
            </div>
          </div>
        )}

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-12 bg-gradient-to-r from-[#ed6605] to-yellow-500 p-8 rounded-2xl text-center"
        >
          <h3 className="text-2xl font-bold text-white mb-4">
            Still have questions?
          </h3>
          <p className="text-white/90 mb-6">
            Our team is here to help you with any queries
          </p>
          <button
            onClick={() => {
              const contactSection = document.getElementById("contact");
              contactSection?.scrollIntoView({ behavior: "smooth" });
            }}
            className="bg-white text-[#ed6605] font-bold px-8 py-3 rounded-full hover:bg-gray-100 transition-colors"
          >
            Contact Us
          </button>
        </motion.div>
      </div>
    </section>
  );
};

export default SolarGuide;
