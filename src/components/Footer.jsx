import React from "react";
import { Link } from "react-router-dom";

const quickLinks = [
  { to: "/", label: "होम" },
  { to: "/about", label: "हमारे बारे में" },
  { to: "/products", label: "उत्पाद" },
  { to: "/services", label: "सेवाएं" },
  { to: "/pricing", label: "ऑफर" },
  { to: "/contact", label: "संपर्क" },
];

const Footer = () => (
  <footer className="bg-gray-900 text-gray-300">
    <div className="max-w-7xl mx-auto px-4 py-12">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* Brand */}
        <div>
          <div className="flex items-center space-x-2 mb-4">
            <span className="text-2xl">⚡</span>
            <div>
              <div className="text-white font-bold text-lg">
                राजदीप पावर पॉइंट
              </div>
              <div className="text-gray-400 text-xs">
                आपके भरोसे का इन्वर्टर, बैटरी और ऑटो इलेक्ट्रिक समाधान
              </div>
            </div>
          </div>
          <p className="text-sm text-gray-400 leading-relaxed">
            सभी प्रकार के इन्वर्टर, बैटरी, कार/ट्रैक्टर ऑटो पार्ट्स की बिक्री
            एवं मरम्मत।
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-white font-bold mb-4 text-lg">Quick Links</h3>
          <ul className="space-y-2 text-sm">
            {quickLinks.map(({ to, label }) => (
              <li key={to}>
                <Link
                  to={to}
                  className="hover:text-yellow-400 transition-colors"
                >
                  → {label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h3 className="text-white font-bold mb-4 text-lg">संपर्क करें</h3>
          <div className="space-y-3 text-sm">
            <p>📍 अंबिका कॉम्प्लेक्स, हरदेवलाला चौक, दसाई </p>
            <p>
              📱 नितेश (बबलू):{" "}
              <a
                href="tel:9893705221"
                className="text-yellow-400 hover:underline"
              >
                9893705221
              </a>
            </p>
            <p>
              📱 रविन्द्र (सोनू):{" "}
              <a
                href="tel:9981885088"
                className="text-yellow-400 hover:underline"
              >
                9981885088
              </a>
            </p>
            <p>🕒 सुबह 9 बजे – शाम 8 बजे</p>
          </div>
        </div>
      </div>

      <div className="border-t border-gray-700 mt-8 pt-6 text-center text-sm text-gray-500">
        © {new Date().getFullYear()} राजदीप पावर पॉइंट. सर्वाधिकार सुरक्षित।
      </div>
    </div>
  </footer>
);

export default Footer;
