import React, { useState } from "react";
import { Link } from "react-router-dom";

const navLinks = [
  { href: "/", label: "होम" },
  { href: "/#products", label: "उत्पाद" },
  { href: "/#services", label: "सेवाएं" },
  { href: "/#contact", label: "संपर्क" },
];

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="bg-white shadow-sm border-b border-gray-100 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2">
            <span className="text-2xl">⚡</span>
            <div>
              <div className="font-bold text-lg leading-tight text-gray-900">
                राजदीप पावर पॉइंट
              </div>
              <div className="text-xs text-gray-400 hidden sm:block">
                Dasai, Dhar (M.P)
              </div>
            </div>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center space-x-1">
            {navLinks.map(({ href, label }) => (
              <a
                key={href}
                href={href}
                className="px-3 py-2 rounded-md text-sm font-medium text-gray-600 hover:bg-blue-50 hover:text-blue-600 transition-colors"
              >
                {label}
              </a>
            ))}
            <a
              href="tel:9893705221"
              className="ml-2 bg-green-500 text-white px-4 py-2 rounded-full text-sm font-bold hover:bg-green-600 transition-colors shadow-sm"
            >
              📞 कॉल करें
            </a>
          </div>

          {/* Mobile menu button */}
          <button
            className="md:hidden p-2 rounded-md hover:bg-gray-100 text-gray-600 text-xl"
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Menu"
          >
            {isOpen ? "✕" : "☰"}
          </button>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="md:hidden pb-4 border-t border-gray-100 pt-2 bg-white">
            {navLinks.map(({ href, label }) => (
              <a
                key={href}
                href={href}
                onClick={() => setIsOpen(false)}
                className="block px-4 py-2.5 text-sm font-medium rounded-md mb-1 text-gray-600 hover:bg-blue-50 hover:text-blue-600 transition-colors"
              >
                {label}
              </a>
            ))}
            <a
              href="tel:9893705221"
              className="block mt-3 bg-green-500 text-white px-4 py-3 rounded-full text-sm font-bold text-center shadow-sm"
            >
              📞 कॉल करें: 9893705221
            </a>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
