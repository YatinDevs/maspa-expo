import React from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import {
  Facebook,
  Twitter,
  Linkedin,
  Instagram,
  Mail,
  Phone,
  MapPin,
  Calendar,
  Users,
  Building,
} from "lucide-react";

// Light color palette
const colors = {
  primary: "#1a6b54",
  primaryLight: "#e8f5f1",
  secondary: "#2d9cdb",
  secondaryLight: "#ebf5fc",
  accent: "#27ae60",
  lightBg: "#f8fcfb",
  white: "#ffffff",
  textDark: "#1a3c2e",
  textGray: "#666666",
  borderLight: "#e0e0e0",
};

const Footer = () => {
  const expoLinks = [
    { label: "About Expo", path: "/" },
    { label: "For Exhibitors", path: "/exhibitors" },
    { label: "For Visitors", path: "/visitors" },
    { label: "Event Schedule", path: "/schedule" },
    { label: "Venue Details", path: "/venue" },
    { label: "Solar Guide", path: "/solar-guide" },
  ];

  const quickActions = [
    {
      label: "Register as Visitor",
      path: "/register-visitor",
      icon: <Users size={14} />,
    },
    {
      label: "Book Exhibition Stall",
      path: "/register-exhibitor",
      icon: <Building size={14} />,
    },
    {
      label: "Sponsorship Inquiry",
      path: "/sponsorship",
      icon: <Building size={14} />,
    },
    {
      label: "Download Brochure",
      path: "/brochure",
      icon: <Calendar size={14} />,
    },
  ];

  const socialLinks = [
    { icon: <Facebook size={18} />, label: "Facebook", url: "#" },
    { icon: <Twitter size={18} />, label: "Twitter", url: "#" },
    { icon: <Linkedin size={18} />, label: "LinkedIn", url: "#" },
    { icon: <Instagram size={18} />, label: "Instagram", url: "#" },
  ];

  const productCategories = [
    "PV Modules",
    "Inverters",
    "Battery Systems",
    "Solar Water Heaters",
    "EV Charging",
    "Green Hydrogen",
    "Wind Energy",
    "Bio-Mass",
  ];

  return (
    <footer
      className="bg-white pt-12 pb-8 px-4 border-t"
      style={{ borderColor: colors.borderLight }}
    >
      <div className="max-w-7xl mx-auto">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {/* Brand Info */}
          <div>
            <div className="mb-4">
              <div className="flex flex-col">
                <div
                  className="text-2xl font-bold mb-1"
                  style={{ color: colors.primary }}
                >
                  MASMA
                </div>
                <div className="text-sm text-gray-500 mb-3">
                  Renewable Energy Expo 2026
                </div>
              </div>
              <p className="text-sm text-gray-600 mb-4">
                Powering Maharashtra's solar future since 2002. A non-profit
                trust dedicated to uplifting the renewable energy ecosystem.
              </p>
            </div>
            <div className="flex gap-3">
              {socialLinks.map(({ icon, label, url }, index) => (
                <a
                  key={index}
                  href={url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 rounded-lg text-gray-600 hover:text-white transition-colors hover:shadow-sm"
                  style={{
                    backgroundColor: colors.lightBg,
                    hoverBackgroundColor: colors.primary,
                  }}
                  aria-label={label}
                >
                  {icon}
                </a>
              ))}
            </div>
          </div>

          {/* Expo Links */}
          <div>
            <h3
              className="text-lg font-semibold mb-4"
              style={{ color: colors.textDark }}
            >
              Expo Information
            </h3>
            <ul className="space-y-2">
              {expoLinks.map((link, index) => (
                <li key={index}>
                  <Link
                    to={link.path}
                    className="text-sm text-gray-600 hover:text-green-600 transition-colors flex items-center"
                  >
                    <span className="mr-2" style={{ color: colors.accent }}>
                      •
                    </span>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick Actions */}
          <div>
            <h3
              className="text-lg font-semibold mb-4"
              style={{ color: colors.textDark }}
            >
              Quick Actions
            </h3>
            <ul className="space-y-3">
              {quickActions.map((action, index) => (
                <li key={index}>
                  <Link
                    to={action.path}
                    className={`text-sm font-medium py-2 px-3 rounded-lg flex items-center gap-2 transition-all ${
                      index === 0 || index === 1
                        ? "hover:shadow-sm"
                        : "hover:text-green-600"
                    }`}
                    style={{
                      backgroundColor:
                        index === 0
                          ? colors.secondaryLight
                          : index === 1
                          ? colors.primaryLight
                          : "transparent",
                      color:
                        index === 0
                          ? colors.secondary
                          : index === 1
                          ? colors.primary
                          : colors.textGray,
                      border:
                        index < 2
                          ? `1px solid ${
                              index === 0 ? colors.secondary : colors.primary
                            }`
                          : "none",
                    }}
                  >
                    {action.icon}
                    {action.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Information */}
          <div>
            <h3
              className="text-lg font-semibold mb-4"
              style={{ color: colors.textDark }}
            >
              Contact Details
            </h3>
            <ul className="space-y-4 text-sm text-gray-600">
              <li className="flex items-start gap-3">
                <MapPin
                  size={16}
                  className="mt-0.5 flex-shrink-0"
                  style={{ color: colors.primary }}
                />
                <span>
                  D-93, 4th Floor, K K Market, Near Shankar Maharaj Math,
                  <br />
                  Pune-Satara Road, Dhankawadi, Pune-43
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Mail size={16} style={{ color: colors.primary }} />
                <a
                  href="mailto:info@masma.in"
                  className="hover:text-green-600 transition-colors"
                >
                  info@masma.in
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Phone size={16} style={{ color: colors.primary }} />
                <div className="space-y-1">
                  <a
                    href="tel:+918999316256"
                    className="hover:text-green-600 transition-colors block"
                  >
                    +91 899 931 6256
                  </a>
                  <a
                    href="tel:+919309167947"
                    className="hover:text-green-600 transition-colors block"
                  >
                    +91 930 916 7947
                  </a>
                </div>
              </li>
              <li className="flex items-center gap-3">
                <Calendar size={16} style={{ color: colors.primary }} />
                <span>13-15 FEB 2026 | 10AM-6PM</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Product Categories */}
        <div className="mb-8">
          <h4
            className="text-sm font-semibold mb-4 text-center"
            style={{ color: colors.textDark }}
          >
            Exhibition Categories
          </h4>
          <div className="flex flex-wrap justify-center gap-2">
            {productCategories.map((category, index) => (
              <span
                key={index}
                className="px-3 py-1 text-xs rounded-full border"
                style={{
                  color: colors.textGray,
                  borderColor: colors.borderLight,
                  backgroundColor: colors.lightBg,
                }}
              >
                {category}
              </span>
            ))}
          </div>
        </div>

        {/* Footer Bottom */}
        <div
          className="pt-6 border-t text-center"
          style={{ borderColor: colors.borderLight }}
        >
          <p className="text-sm text-gray-500">
            © {new Date().getFullYear()}{" "}
            <span className="font-medium" style={{ color: colors.primary }}>
              Maharashtra Solar Manufacturers Association (MASMA)
            </span>
            . All Rights Reserved.
          </p>
          <div className="mt-2 text-xs text-gray-400">
            <Link to="/privacy-policy" className="hover:text-green-600 mx-2">
              Privacy Policy
            </Link>
            <span className="mx-2">•</span>
            <Link to="/terms" className="hover:text-green-600 mx-2">
              Terms of Service
            </Link>
            <span className="mx-2">•</span>
            <span>A 25-year-old non-profit Trust</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
