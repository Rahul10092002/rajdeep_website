import React, { useState } from "react";
import { Link } from "react-router-dom";

const products = [
  {
    icon: "🔋",
    img: "https://www.batteryboss.in/assets/images/batteryboss/battery/361_OKAYA%20optt19060_160AH%20Tall%20Tubular.jpg",
    title: "इन्वर्टर बैटरी",
    desc: "Exide, Amaron, Okaya, Luminous और अन्य ब्रांड",
    link: "/products",
  },
  {
    icon: "🚜",
    img: "https://tiimg.tistatic.com/fp/1/008/581/long-lasting-heavy-duty-vibration-free-four-wheeler-tractor-batteries-070.jpg",
    title: "ट्रैक्टर बैटरी",
    desc: "खेती और भारी वाहनों के लिए मजबूत बैटरी",
    link: "/products",
  },
  {
    icon: "🚗",
    img: "https://i.pinimg.com/474x/8d/37/0a/8d370a882c90c159122a94b551d7b8d0.jpg",
    title: "कार बैटरी",
    desc: "सभी कारों के लिए बैटरी, तुरंत बदलाव",
    link: "/products",
  },
  {
    icon: "⚡",
    img: "https://content.jdmagicbox.com/v2/comp/bikaner/y7/9999px151.x151.210611130541.q9y7/catalogue/sourbh-battery-mg-road-bikaner-battery-dealers-i27zn8r5ch-250.jpg",
    title: "इन्वर्टर मशीन",
    desc: "छोटे से बड़े घर के लिए सभी क्षमता",
    link: "/products",
  },
  {
    icon: "🔧",
    img: "https://media.monolithicpower.com/wysiwyg/Educational/Automotive_Chapter_7_Fig4-_960_x_680.png",
    title: "Self और Alternator",
    desc: "स्टार्टर और Alternator रिपेयर व बिक्री",
    link: "/products",
  },
];

const services = [
  {
    icon: "🔧",
    img: "https://content.jdmagicbox.com/v2/comp/vadodara/42/0265p265std1242/catalogue/indian-engineering-company-ranoli-vadodara-generator-repair-and-services-6nlzaJc4SF.jpg",
    title: "इन्वर्टर रिपेयर",
    desc: "सभी ब्रांड के इन्वर्टर की मरम्मत",
  },
  {
    icon: "🔋",
    img: "https://content.jdmagicbox.com/comp/def_content/battery-repair-and-services-amaron/mjed6za9hs-battery-repair-and-services-amaron-8-kfc0n.jpg",
    title: "बैटरी चार्ज और रिपेयर",
    desc: "बैटरी की जांच, चार्जिंग और मरम्मत",
  },
  {
    icon: "⚙️",
    img: "https://content.jdmagicbox.com/comp/def_content/self-starter-repair-and-services/3-self-starter-repair-and-services-1-t463p.jpg",
    title: "Self / स्टार्टर रिपेयर",
    desc: "ट्रैक्टर और कार के स्टार्टर की मरम्मत",
  },
  {
    icon: "🔌",
    img: "https://content.jdmagicbox.com/comp/def_content/high-voltage-alternators-refurnishing/high-voltage-alternators-refurnishing-2-high-voltage-alternators-refurnishing-2-7mrs6.jpg",
    title: "Alternator रिपेयर",
    desc: "चार्जिंग समस्या का तुरंत समाधान",
  },
  {
    icon: "🔄",
    img: "https://content.jdmagicbox.com/v2/comp/indore/d5/0731px731.x731.120812105351.u8d5/catalogue/new-national-battery-dawa-bazar-indore-automobile-battery-dealers-1dzufbvrr6.jpg",
    title: "बैटरी एक्सचेंज",
    desc: "पुरानी बैटरी पर सर्वोत्तम दाम",
  },
  {
    icon: "🛠️",
    img: "https://content.jdmagicbox.com/v2/comp/hyderabad/t6/040pxx40.xx40.150711133143.y8t6/catalogue/fathima-electricals-kondapur-hyderabad-air-cooler-repair-and-services-4128t5buxt.jpg",
    title: "वायरिंग और इलेक्ट्रिक चेकअप",
    desc: "फॉल्ट खोजना और ठीक करना",
  },
];

const reasons = [
  {
    icon: "�️",
    title: "गांव की भरोसेमंद दुकान",
    desc: "पुरानी और जानी-पहचानी दुकान",
  },
  { icon: "💰", title: "सही दाम", desc: "उचित और पारदर्शी कीमत" },
  {
    icon: "🏆",
    title: "सभी ब्रांड एक जगह",
    desc: "Exide, Amaron, Okaya, Microtek आदि",
  },
  { icon: "⚡", title: "जल्दी सर्विस", desc: "तुरंत काम और सही समाधान" },
  { icon: "👨‍🔧", title: "अनुभवी कारीगर", desc: "सालों का अनुभव और विश्वास" },
];

const ContactForm = () => {
  const [form, setForm] = useState({ name: "", phone: "", message: "" });
  const [sent, setSent] = useState(false);
  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });
  const handleSubmit = (e) => {
    e.preventDefault();
    const msg = `नमस्ते! मेरा नाम ${form.name} है।\nमोबाइल: ${form.phone}\n\nसंदेश: ${form.message}`;
    window.open(
      `https://wa.me/919893705221?text=${encodeURIComponent(msg)}`,
      "_blank",
      "noopener,noreferrer",
    );
    setSent(true);
    setTimeout(() => setSent(false), 5000);
  };
  return (
    <form onSubmit={handleSubmit} className="space-y-3">
      <input
        type="text"
        name="name"
        value={form.name}
        onChange={handleChange}
        required
        maxLength={60}
        placeholder="आपका नाम"
        className="w-full border border-gray-200 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:border-blue-500 bg-white"
      />
      <input
        type="tel"
        name="phone"
        value={form.phone}
        onChange={handleChange}
        required
        pattern="[6-9][0-9]{9}"
        maxLength={10}
        placeholder="मोबाइल नंबर"
        className="w-full border border-gray-200 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:border-blue-500 bg-white"
      />
      <textarea
        name="message"
        value={form.message}
        onChange={handleChange}
        required
        rows={3}
        maxLength={500}
        placeholder="समस्या / संदेश..."
        className="w-full border border-gray-200 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:border-blue-500 bg-white resize-none"
      />
      <button
        type="submit"
        className="w-full bg-green-500 text-white py-3 rounded-lg font-bold text-sm hover:bg-green-600 transition-colors"
      >
        💬 WhatsApp पर भेजें
      </button>
      {sent && (
        <p className="text-green-600 text-center text-sm font-medium">
          ✅ WhatsApp खुल रहा है...
        </p>
      )}
    </form>
  );
};

const Home = () => (
  <>
    {/* Hero */}
    <section
      className="py-20 px-4"
      style={{ background: "linear-gradient(to right, #eff6ff, #f0fdf4)" }}
    >
      <div className="max-w-4xl mx-auto text-center">
        <div className="inline-flex items-center gap-2 bg-blue-100 text-blue-700 px-4 py-1.5 rounded-full text-sm font-semibold mb-5">
          ⚡ दसाई  की भरोसेमंद दुकान
        </div>
        <h1 className="text-4xl md:text-5xl font-bold mb-4 text-gray-900">
          राजदीप पावर पॉइंट
        </h1>
        <p className="text-xl md:text-2xl text-blue-700 font-semibold mb-3">
          इन्वर्टर, बैटरी और ऑटो इलेक्ट्रिक सर्विस की भरोसेमंद दुकान
        </p>
        <p className="text-base md:text-lg text-gray-600 mb-2 max-w-2xl mx-auto leading-relaxed">
          हमारे यहां सभी कंपनियों के इन्वर्टर, बैटरी, ट्रैक्टर बैटरी, कार बैटरी
          उपलब्ध हैं।
        </p>
        <p className="text-base md:text-lg text-gray-600 mb-2 max-w-2xl mx-auto leading-relaxed">
          साथ ही Self (स्टार्टर), Alternator और इन्वर्टर रिपेयर की सुविधा भी दी
          जाती है।
        </p>
        <p className="text-sm text-green-700 font-semibold mb-8 max-w-xl mx-auto">
          🌿 गांव और आसपास के क्षेत्र में भरोसेमंद सेवा के लिए हम हमेशा तैयार
          हैं।
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center flex-wrap">
          <a
            href="tel:9893705221"
            className="bg-green-500 text-white px-8 py-3 rounded-full text-lg font-bold hover:bg-green-600 transition-colors shadow-md"
          >
            📞 अभी कॉल करें
          </a>
          <a
            href="https://wa.me/919893705221?text=%E0%A4%A8%E0%A4%AE%E0%A4%B8%E0%A5%8D%E0%A4%A4%E0%A5%87!%20%E0%A4%AE%E0%A5%81%E0%A4%9D%E0%A5%87%20%E0%A4%9C%E0%A4%BE%E0%A4%A8%E0%A4%95%E0%A4%BE%E0%A4%B0%E0%A5%80%20%E0%A4%9A%E0%A4%BE%E0%A4%B9%E0%A4%BF%E0%A4%8F"
            target="_blank"
            rel="noopener noreferrer"
            className="border-2 border-blue-600 text-blue-700 bg-white px-8 py-3 rounded-full text-lg font-bold hover:bg-blue-50 transition-colors shadow-md"
          >
            💬 WhatsApp करें
          </a>
          <a
            href="#contact"
            className="bg-white border-2 border-gray-200 text-gray-700 px-8 py-3 rounded-full text-lg font-bold hover:bg-gray-50 transition-colors shadow-md"
          >
            📍 दुकान का पता देखें
          </a>
        </div>
      </div>
    </section>

    {/* Hero Photo Gallery */}
    <section className="bg-[#F9FAFB] py-6 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {[
            {
              src: "https://content.jdmagicbox.com/v2/comp/indore/d5/0731px731.x731.120812105351.u8d5/catalogue/new-national-battery-dawa-bazar-indore-automobile-battery-dealers-1dzufbvrr6.jpg",
              alt: "बैटरी दुकान",
            },
            {
              src: "https://content.jdmagicbox.com/v2/comp/bikaner/y7/9999px151.x151.210611130541.q9y7/catalogue/sourbh-battery-mg-road-bikaner-battery-dealers-i27zn8r5ch-250.jpg",
              alt: "बैटरी सर्विस",
            },
            {
              src: "https://content.jdmagicbox.com/v2/comp/vadodara/42/0265p265std1242/catalogue/indian-engineering-company-ranoli-vadodara-generator-repair-and-services-6nlzaJc4SF.jpg",
              alt: "इन्वर्टर सर्विस",
            },
            {
              src: "https://content.jdmagicbox.com/comp/def_content/high-voltage-alternators-refurnishing/high-voltage-alternators-refurnishing-2-high-voltage-alternators-refurnishing-2-7mrs6.jpg",
              alt: "Alternator सर्विस",
            },
          ].map((item, i) => (
            <div
              key={i}
              className="h-40 md:h-48 rounded-xl overflow-hidden shadow-sm"
            >
              <img
                src={item.src}
                alt={item.alt}
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
              />
            </div>
          ))}
        </div>
      </div>
    </section>

    {/* Brands strip */}
    <section className="bg-white border-y border-gray-100 py-4 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-wrap justify-center items-center gap-x-8 gap-y-2 text-gray-600 font-semibold text-sm">
          {["Exide", "Amaron", "Okaya", "Luminous", "Microtek", "Livguard"].map(
            (b) => (
              <span key={b}>✓ {b}</span>
            ),
          )}
        </div>
      </div>
    </section>

    {/* Products */}
    <section id="products" className="py-16 px-4 bg-[#F9FAFB]">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900">
            हमारे प्रमुख उत्पाद
          </h2>
          <p className="text-gray-500 mt-2">
            इन्वर्टर, बैटरी, ऑटो पार्ट्स — सभी एक ही जगह
          </p>
          <div className="w-16 h-1 bg-blue-600 mx-auto mt-3 rounded-full"></div>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {products.map((p, i) => (
            <Link
              key={i}
              to={p.link}
              className="bg-white border border-[#E5E7EB] rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-all group"
            >
              <div className="h-44 overflow-hidden bg-gray-50">
                <img
                  src={p.img}
                  alt={p.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <div className="p-5 text-center">
                <div className="text-2xl mb-1">{p.icon}</div>
                <h3 className="text-lg font-bold text-gray-900 mb-1">
                  {p.title}
                </h3>
                <p className="text-sm text-gray-500 mb-3">{p.desc}</p>
                <span className="inline-block bg-blue-50 text-blue-600 text-sm font-semibold px-4 py-1.5 rounded-full group-hover:bg-blue-600 group-hover:text-white transition-colors">
                  जानें अधिक →
                </span>
              </div>
            </Link>
          ))}
        </div>
        <div className="text-center mt-8">
          <Link
            to="/products"
            className="bg-blue-600 text-white px-8 py-3 rounded-full font-bold hover:bg-blue-700 transition-colors"
          >
            सभी उत्पाद देखें →
          </Link>
        </div>
      </div>
    </section>

    {/* Services */}
    <section id="services" className="py-16 px-4 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900">हमारी सेवाएं</h2>
          <p className="text-gray-500 mt-2">त्वरित और भरोसेमंद सर्विस</p>
          <div className="w-16 h-1 bg-blue-600 mx-auto mt-3 rounded-full"></div>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((s, i) => (
            <div
              key={i}
              className="bg-white border border-[#E5E7EB] rounded-xl overflow-hidden shadow-sm hover:shadow-md hover:bg-[#EFF6FF] transition-all"
            >
              <div className="h-40 overflow-hidden bg-gray-100">
                <img
                  src={s.img}
                  alt={s.title}
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                />
              </div>
              <div className="p-5 text-center">
                <div className="text-3xl mb-2">{s.icon}</div>
                <h3 className="text-lg font-bold text-gray-900 mb-1">
                  {s.title}
                </h3>
                <p className="text-sm text-gray-600">{s.desc}</p>
              </div>
            </div>
          ))}
        </div>
        <div className="text-center mt-8">
          <Link
            to="/services"
            className="bg-blue-600 text-white px-8 py-3 rounded-full font-bold hover:bg-blue-700 transition-colors"
          >
            सभी सेवाएं देखें →
          </Link>
        </div>
      </div>
    </section>

    {/* Why Choose Us */}
    <section className="py-16 px-4 bg-[#F9FAFB]">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-10">
          <h2 className="text-3xl font-bold text-gray-900">
            हमें क्यों चुनें?
          </h2>
          <div className="w-16 h-1 bg-yellow-400 mx-auto mt-3 rounded-full"></div>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {reasons.map((r, i) => (
            <div
              key={i}
              className="flex items-start gap-4 bg-white rounded-xl p-5 shadow-sm border border-[#E5E7EB]"
            >
              <span className="text-3xl leading-none mt-0.5">{r.icon}</span>
              <div>
                <h3 className="text-base font-bold text-gray-900">{r.title}</h3>
                <p className="text-sm text-gray-500 mt-0.5">{r.desc}</p>
              </div>
            </div>
          ))}
        </div>
        <p className="text-center text-blue-700 font-semibold mt-8 text-lg italic">
          “एक बार सेवा का मौका जरूर दें” 🙏
        </p>
      </div>
    </section>

    {/* CTA Banner */}
    <section className="bg-blue-600 py-12 px-4">
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="text-3xl font-bold text-white mb-2">
          बैटरी या इन्वर्टर की कोई भी समस्या हो — आज ही संपर्क करें!
        </h2>
        <p className="text-blue-100 text-lg mb-6">
          🏠 घर / खेत पर सर्विस उपलब्ध &nbsp;|&nbsp; 🕒 सुबह 9 बजे – शाम 8 बजे
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a
            href="tel:9893705221"
            className="bg-yellow-400 text-gray-900 px-8 py-3 rounded-full text-lg font-bold hover:bg-yellow-300 transition-colors shadow-md"
          >
            📞 9893705221
          </a>
          <a
            href="tel:9981885088"
            className="bg-yellow-400 text-gray-900 px-8 py-3 rounded-full text-lg font-bold hover:bg-yellow-300 transition-colors shadow-md"
          >
            📞 9981885088
          </a>
        </div>
      </div>
    </section>

    {/* Contact Section */}
    <section id="contact" className="py-14 px-4 bg-white">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-10">
          <h2 className="text-3xl font-bold text-gray-900">संपर्क करें</h2>
          <p className="text-gray-500 mt-2">हम आपकी सहायता के लिए तैयार हैं</p>
          <div className="w-16 h-1 bg-green-500 mx-auto mt-3 rounded-full"></div>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Form */}
          <div className="bg-blue-50 rounded-2xl p-6">
            <h3 className="text-lg font-bold text-gray-900 mb-4">
              📝 संदेश भेजें (WhatsApp)
            </h3>
            <ContactForm />
          </div>

          {/* Map */}
          <div>
            <div className="rounded-xl overflow-hidden border border-gray-200 shadow-sm">
              <iframe
                title="राजदीप पावर पॉइंट लोकेशन"
                src="https://maps.google.com/maps?q=Ambika+Complex+Hardevlala+Chowk+Dasai+Madhya+Pradesh&output=embed"
                width="100%"
                height="260"
                style={{ border: 0 }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
            <div className="text-center mt-3">
              <a
                href="https://maps.app.goo.gl/mufe3eCT5LPeCv3N9"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block bg-blue-600 text-white px-6 py-2.5 rounded-full text-sm font-bold hover:bg-blue-700 transition-colors mt-1"
              >
                🗺️ Google Maps पर देखें
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  </>
);

export default Home;
