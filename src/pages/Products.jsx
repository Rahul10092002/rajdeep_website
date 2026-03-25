import React, { useState } from "react";

const categories = [
  { id: "all", label: "सभी उत्पाद" },
  { id: "inverter-battery", label: "इन्वर्टर बैटरी" },
  { id: "tractor-battery", label: "ट्रैक्टर बैटरी" },
  { id: "car-battery", label: "कार बैटरी" },
  { id: "inverter", label: "इन्वर्टर मशीन" },
  { id: "self-alternator", label: "Self / Alternator" },
];

const allProducts = [
  {
    id: 1,
    category: "inverter-battery",
    icon: "🔋",
    brand: "Exide",
    title: "Exide इन्वर्टर बैटरी",
    desc: "लंबे जीवन और उच्च प्रदर्शन वाली Exide बैटरी",
    features: ["1 वर्ष वारंटी", "लो मेंटेनेंस", "फास्ट चार्जिंग"],
    badge: "Best Seller",
  },
  {
    id: 2,
    category: "inverter-battery",
    icon: "🔋",
    brand: "Amaron",
    title: "Amaron इन्वर्टर बैटरी",
    desc: "Zero Maintenance बैटरी, लंबा बैकअप",
    features: ["18 महीने वारंटी", "Zero Maintenance", "High Backup"],
    badge: "Popular",
  },
  {
    id: 3,
    category: "inverter-battery",
    icon: "🔋",
    brand: "Okaya",
    title: "Okaya इन्वर्टर बैटरी",
    desc: "उचित कीमत में बेहतरीन परफॉर्मेंस",
    features: ["1 वर्ष वारंटी", "किफायती", "अच्छा बैकअप"],
    badge: "",
  },
  {
    id: 4,
    category: "inverter-battery",
    icon: "🔋",
    brand: "Luminous / Livguard",
    title: "Luminous / Livguard बैटरी",
    desc: "भरोसेमंद और टिकाऊ बैटरी",
    features: ["1.5 वर्ष वारंटी", "टिकाऊ", "विश्वसनीय"],
    badge: "",
  },
  {
    id: 5,
    category: "tractor-battery",
    icon: "🚜",
    brand: "Exide / Amaron",
    title: "ट्रैक्टर बैटरी 12V",
    desc: "ट्रैक्टर और भारी वाहनों के लिए मजबूत बैटरी",
    features: ["Heavy Duty", "खेती के लिए उपयुक्त", "लंबा जीवन"],
    badge: "Heavy Duty",
  },
  {
    id: 6,
    category: "tractor-battery",
    icon: "🚜",
    brand: "Multiple Brands",
    title: "ट्रक / टेम्पो बैटरी",
    desc: "सभी भारी वाहनों के लिए उपलब्ध",
    features: ["24V / 12V", "High Capacity", "टिकाऊ"],
    badge: "",
  },
  {
    id: 7,
    category: "car-battery",
    icon: "🚗",
    brand: "Exide / Amaron",
    title: "कार / जीप बैटरी",
    desc: "सभी कारों और जीपों के लिए बैटरी",
    features: ["तुरंत बदलाव", "Maintenance Free", "वारंटी सहित"],
    badge: "",
  },
  {
    id: 8,
    category: "car-battery",
    icon: "🚗",
    brand: "Okaya / Luminous",
    title: "हल्की गाड़ी बैटरी",
    desc: "छोटी कार और मोटरसाइकल के लिए",
    features: ["Compact Size", "हल्का वजन", "Long Life"],
    badge: "",
  },
  {
    id: 9,
    category: "inverter",
    icon: "⚡",
    brand: "Microtek / Luminous",
    title: "700VA – 1000VA इन्वर्टर",
    desc: "छोटे घर और दुकान के लिए",
    features: ["LED Display", "Auto Reset", "Overload Protection"],
    badge: "",
  },
  {
    id: 10,
    category: "inverter",
    icon: "⚡",
    brand: "Luminous / Exide",
    title: "1500VA – 2000VA इन्वर्टर",
    desc: "बड़े घर और दुकान के लिए",
    features: ["Pure Sine Wave", "LCD Display", "Smart Charging"],
    badge: "Popular",
  },
  {
    id: 11,
    category: "inverter",
    icon: "⚡",
    brand: "Multiple Brands",
    title: "USB/BT Speaker इन्वर्टर",
    desc: "स्पीकर और USB चार्जिंग के साथ",
    features: ["Built-in Speaker", "USB Port", "Bluetooth"],
    badge: "Special",
  },
  {
    id: 12,
    category: "self-alternator",
    icon: "⚙️",
    brand: "All Brands",
    title: "Self (स्टार्टर) रिपेयर",
    desc: "ट्रैक्टर, कार और अन्य वाहनों के स्टार्टर की मरम्मत",
    features: ["तुरंत सर्विस", "सभी मॉडल", "उचित कीमत"],
    badge: "",
  },
  {
    id: 13,
    category: "self-alternator",
    icon: "🔌",
    brand: "All Brands",
    title: "Alternator रिपेयर",
    desc: "चार्जिंग समस्या का तुरंत समाधान",
    features: ["फ्री डायग्नोस्टिक", "वायंडिंग रिपेयर", "लंबी वारंटी"],
    badge: "",
  },
];

const Products = () => {
  const [activeTab, setActiveTab] = useState("all");

  const filtered =
    activeTab === "all"
      ? allProducts
      : allProducts.filter((p) => p.category === activeTab);

  return (
    <>
      {/* Header */}
      <section className="bg-gradient-to-br from-blue-700 to-blue-900 text-white py-16 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl font-bold mb-4">हमारे उत्पाद</h1>
          <p className="text-blue-200 text-lg">
            सभी प्रकार के इन्वर्टर, बैटरी और सोलर उत्पाद
          </p>
        </div>
      </section>

      {/* Category Tabs */}
      <section className="bg-white sticky top-16 z-40 shadow-sm">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex overflow-x-auto gap-2 py-3 scrollbar-hide">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveTab(cat.id)}
                className={`px-5 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-colors ${
                  activeTab === cat.id
                    ? "bg-blue-600 text-white"
                    : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Products Grid */}
      <section className="py-12 px-4 bg-gray-50 min-h-[60vh]">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filtered.map((product) => (
              <div
                key={product.id}
                className="bg-white rounded-2xl p-6 shadow-sm hover:shadow-md transition-shadow relative"
              >
                {product.badge && (
                  <span className="absolute top-4 right-4 bg-yellow-400 text-blue-900 text-xs font-bold px-2 py-1 rounded-full">
                    {product.badge}
                  </span>
                )}
                <div className="text-4xl mb-3">{product.icon}</div>
                <div className="text-xs font-bold text-blue-600 mb-1 uppercase tracking-wide">
                  {product.brand}
                </div>
                <h3 className="text-lg font-bold text-gray-800 mb-2">
                  {product.title}
                </h3>
                <p className="text-sm text-gray-500 mb-4">{product.desc}</p>
                <ul className="space-y-1 mb-4">
                  {product.features.map((f, i) => (
                    <li
                      key={i}
                      className="text-xs text-gray-600 flex items-center space-x-1"
                    >
                      <span className="text-green-500">✓</span>
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
                <a
                  href="tel:9893705221"
                  className="block w-full bg-blue-600 text-white text-center py-2 rounded-xl text-sm font-bold hover:bg-blue-700 transition-colors"
                >
                  कीमत जानें 📞
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-blue-600 text-white py-12 px-4 text-center">
        <h2 className="text-2xl font-bold mb-3">
          उत्पाद के बारे में जानकारी चाहिए?
        </h2>
        <p className="text-blue-200 mb-6">
          हमसे सीधे संपर्क करें — सबसे कम दाम की गारंटी
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a
            href="tel:9893705221"
            className="bg-yellow-400 text-blue-900 px-8 py-3 rounded-full font-bold hover:bg-yellow-300 transition-colors"
          >
            📞 9893705221
          </a>
          <a
            href="tel:9981885088"
            className="bg-white text-blue-700 px-8 py-3 rounded-full font-bold hover:bg-blue-50 transition-colors"
          >
            📞 9981885088
          </a>
        </div>
      </section>
    </>
  );
};

export default Products;
