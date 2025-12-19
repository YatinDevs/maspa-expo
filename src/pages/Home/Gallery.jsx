import React from "react";
import { motion } from "framer-motion";
import { FaImage, FaVideo, FaDownload } from "react-icons/fa";

const Gallery = () => {
  const images = [
    { id: 1, type: "photo", title: "Exhibition Hall 2023" },
    { id: 2, type: "photo", title: "Networking Session" },
    { id: 3, type: "photo", title: "Product Launch" },
    { id: 4, type: "photo", title: "Award Ceremony" },
    { id: 5, type: "video", title: "Expo Highlights 2023" },
    { id: 6, type: "video", title: "Interview Sessions" },
  ];

  return (
    <section id="gallery" className="py-20 px-4 bg-gray-50">
      <div className="container mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-[#005aa8] mb-4">
            Photo & Video Gallery
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Relive the moments from previous MASMA Expo editions
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {images.map((image, index) => (
            <motion.div
              key={image.id}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-shadow"
            >
              <div className="h-48 bg-gradient-to-br from-[#005aa8] to-[#ed6605] flex items-center justify-center">
                {image.type === "photo" ? (
                  <FaImage className="text-white text-5xl opacity-30" />
                ) : (
                  <FaVideo className="text-white text-5xl opacity-30" />
                )}
              </div>
              <div className="p-4">
                <div className="flex items-center justify-between">
                  <h3 className="font-bold text-gray-800">{image.title}</h3>
                  <span
                    className={`px-2 py-1 rounded-full text-xs font-medium ${
                      image.type === "photo"
                        ? "bg-blue-100 text-blue-800"
                        : "bg-red-100 text-red-800"
                    }`}
                  >
                    {image.type === "photo" ? "PHOTO" : "VIDEO"}
                  </span>
                </div>
              </div>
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
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="text-left">
              <h3 className="text-2xl font-bold text-white mb-2">
                Download Media Kit
              </h3>
              <p className="text-white/90">
                Logos, photos, and press materials for media coverage
              </p>
            </div>
            <button className="bg-white text-[#005aa8] font-bold px-6 py-3 rounded-full hover:bg-gray-100 transition-colors flex items-center gap-2">
              <FaDownload /> Download Kit
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Gallery;
