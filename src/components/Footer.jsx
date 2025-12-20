import React, { useState } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";

import {
  FaFacebook,
  FaTwitter,
  FaLinkedin,
  FaInstagram,
  FaPhone,
  FaEnvelope,
  FaMapMarkerAlt,
  FaCalendarAlt,
} from "react-icons/fa";
import { logo } from "../assets";

const Footer = () => {
  const currentYear = new Date().getFullYear();
  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      const offset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth",
      });
    }
  };
  return (
    <footer className="bg-white border-t border-gray-200 pt-8 pb-6">
      <div className="container mx-auto px-4 max-w-6xl">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* Logo & Description */}
          <div className="md:col-span-1">
            <motion.div
              className="flex items-center space-x-2 cursor-pointer"
              whileHover={{ scale: 1.05 }}
              onClick={() => scrollToSection("home")}
            >
              <img
                src={logo}
                alt="MASMA Expo Logo"
                className="h-18 w-full object-contain"
              />
            </motion.div>
            <p className="text-sm text-gray-600 mb-4">
              Powering Maharashtra's solar future since 2002. A non-profit trust
              dedicated to uplifting the renewable energy ecosystem.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-bold text-gray-800 mb-4">Quick Links</h3>
            <ul className="space-y-2">
              {[
                { label: "Home", path: "/" },
                { label: "About MASMA", path: "/about" },
                { label: "Exhibitors", path: "/exhibitors" },
                { label: "Visitors", path: "/visitors" },
                { label: "Schedule", path: "/schedule" },
              ].map((item, index) => (
                <li key={index}>
                  <Link
                    to={item.path}
                    className="text-sm text-gray-600 hover:text-[#ed6605] transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Important Links */}
          <div>
            <h3 className="font-bold text-gray-800 mb-4">Important Links</h3>
            <ul className="space-y-2">
              {[
                {
                  label: "Register as Visitor",
                  path: "https://masmaexpo.vercel.app/visitors",
                },
                {
                  label: "Book Exhibition Stall",
                  path: "https://masmaexhibits.vercel.app/register",
                },
                { label: "Sponsorship", path: "/sponsorship" },
                { label: "Venue Info", path: "/venue" },
                { label: "Contact Us", path: "/contact" },
              ].map((item, index) => (
                <li key={index}>
                  <Link
                    to={item.path}
                    className={`text-sm ${
                      index < 2
                        ? "font-medium text-[#005aa8] hover:text-[#ed6605]"
                        : "text-gray-600 hover:text-[#ed6605]"
                    } transition-colors`}
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="font-bold text-gray-800 mb-4">Contact Info</h3>
            <ul className="space-y-3 text-sm text-gray-600">
              <li className="flex items-start gap-3">
                <FaMapMarkerAlt className="text-[#ed6605] mt-0.5 flex-shrink-0" />
                <span>
                  D-93, 4th Floor, K K Market,
                  <br />
                  Pune-Satara Road, Dhankawadi,
                  <br />
                  Pune-411043
                </span>
              </li>
              <li className="flex items-center gap-3">
                <FaPhone className="text-[#ed6605]" />
                <a href="tel:+918999316256" className="hover:text-[#005aa8]">
                  +91 899 931 6256
                </a>
              </li>
              <li className="flex items-center gap-3">
                <FaEnvelope className="text-[#ed6605]" />
                <a href="mailto:info@masma.in" className="hover:text-[#005aa8]">
                  info@masma.in
                </a>
              </li>
              <li className="flex items-center gap-3">
                <FaCalendarAlt className="text-[#ed6605]" />
                <span>13-15 FEB 2026</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-gray-200 pt-6">
          {/* Social Links */}
          <div className="flex justify-center mb-6">
            <div className="flex gap-4">
              {[
                { icon: <FaFacebook />, label: "Facebook", url: "#" },
                { icon: <FaTwitter />, label: "Twitter", url: "#" },
                { icon: <FaLinkedin />, label: "LinkedIn", url: "#" },
                { icon: <FaInstagram />, label: "Instagram", url: "#" },
              ].map((social, index) => (
                <a
                  key={index}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-8 h-8 flex items-center justify-center rounded-full bg-gray-100 text-gray-600 hover:bg-[#005aa8] hover:text-white transition-colors"
                  aria-label={social.label}
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Copyright */}
          <div className="text-center">
            <p className="text-sm text-gray-500">
              © {currentYear}{" "}
              <span className="font-medium text-[#005aa8]">
                Maharashtra Solar Manufacturers Association (MASMA)
              </span>
              . All Rights Reserved.
            </p>
            <p className="text-xs text-gray-400 mt-1">
              A 25-year-old non-profit Trust | Promoting renewable energy in
              Maharashtra since 2002
            </p>
            <div className="mt-2 text-xs text-gray-400">
              <Link to="/privacy" className="hover:text-[#005aa8] mx-2">
                Privacy Policy
              </Link>
              <span className="mx-2">•</span>
              <Link to="/terms" className="hover:text-[#005aa8] mx-2">
                Terms of Service
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
