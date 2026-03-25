import React from "react";

const offers = [
  {
    icon: "🎯",
    title: "इन्वर्टर + बैटरी सेट ऑफर",
    desc: "इन्वर्टर और बैटरी एक साथ लेने पर विशेष छूट",
    badge: "Best Deal",
    features: [
      "900W इन्वर्टर + बैटरी combo",
      "इंस्टॉलेशन निःशुल्क",
      "वारंटी कार्ड",
      "फ्री होम डिलीवरी",
    ],
    cardClass: "border-blue-400 bg-blue-50",
    badgeClass: "bg-blue-600 text-white",
    btnClass: "bg-blue-600 hover:bg-blue-700 text-white",
  },
  {
    icon: "🚜",
    title: "ट्रैक्टर बैटरी ऑफर",
    desc: "किसानों के लिए विशेष कीमत और शानदार ऑफर",
    badge: "किसान ऑयलर",
    features: [
      "ट्रैक्टर के सभी मॉडल",
      "Heavy Duty क्वालिटी",
      "उचित कीमत",
      "वारंटी सहित",
    ],
    cardClass: "border-yellow-400 bg-yellow-50",
    badgeClass: "bg-yellow-500 text-white",
    btnClass: "bg-yellow-500 hover:bg-yellow-600 text-white",
  },
  {
    icon: "🔄",
    title: "पुरानी बैटरी एक्सचेंज ऑयलर",
    desc: "पुरानी बैटरी दें, नई बैटरी पर शानदार छूट पाएं",
    badge: "Exchange Offer",
    features: [
      "सभी ब्रांड की पुरानी बैटरी",
      "उचित मूल्यांकन",
      "तुरंत एक्सचेंज",
      "नई वारंटी",
    ],
    cardClass: "border-green-400 bg-green-50",
    badgeClass: "bg-green-600 text-white",
    btnClass: "bg-green-600 hover:bg-green-700 text-white",
  },
];

const productList = [
  { name: "900W इन्वर्टर + बैटरी सेट", note: "घर के लिए आदर्श" },
  { name: "1815 / 150Ah बैटरी सेट", note: "हाई बैकअप" },
  { name: "ट्रैक्टर बैटरी ऑफर", note: "किसान स्पेशल" },
  { name: "कार बैटरी", note: "सभी मॉडल" },
  { name: "Self (स्टार्टर) रिपेयर", note: "तुरंत सर्विस" },
  { name: "Alternator रिपेयर", note: "चार्जिंग समस्या" },
];

const Pricing = () => (
  <>
    {/* Header */}
    <section className="bg-gradient-to-br from-blue-700 to-blue-900 text-white py-16 px-4">
      <div className="max-w-4xl mx-auto text-center">
        <h1 className="text-4xl font-bold mb-4">ऑफर और कीमतें</h1>
        <p className="text-blue-200 text-lg">सर्वोत्तम कीमत और आकर्षक ऑफर</p>
      </div>
    </section>

    {/* Offers */}
    <section className="py-16 px-4 bg-white">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-800">हमारे विशेष ऑफर</h2>
          <div className="w-16 h-1 bg-yellow-400 mx-auto mt-3 rounded-full"></div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {offers.map((offer, i) => (
            <div
              key={i}
              className={`rounded-2xl border-2 p-7 relative ${offer.cardClass}`}
            >
              <span
                className={`absolute top-4 right-4 text-xs font-bold px-3 py-1 rounded-full ${offer.badgeClass}`}
              >
                {offer.badge}
              </span>
              <div className="text-5xl mb-4">{offer.icon}</div>
              <h3 className="text-xl font-bold text-gray-800 mb-2">
                {offer.title}
              </h3>
              <p className="text-gray-600 text-sm mb-5">{offer.desc}</p>
              <ul className="space-y-2 mb-6">
                {offer.features.map((f, j) => (
                  <li
                    key={j}
                    className="flex items-center space-x-2 text-sm text-gray-700"
                  >
                    <span className="text-green-500 font-bold">✓</span>
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
              <a
                href="tel:9893705221"
                className={`block w-full text-center py-3 rounded-xl font-bold transition-colors ${offer.btnClass}`}
              >
                📞 कीमत जानें
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>

    {/* Product List */}
    <section className="py-16 px-4 bg-gray-50">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-800">उत्पाद सूची</h2>
          <p className="text-gray-500 mt-2">
            कीमत के लिए कॉल करें — सबसे कम दाम की गारंटी
          </p>
          <div className="w-16 h-1 bg-blue-600 mx-auto mt-3 rounded-full"></div>
        </div>
        <div className="bg-white rounded-2xl shadow-sm overflow-hidden">
          <table className="w-full">
            <thead>
              <tr className="bg-blue-600 text-white">
                <th className="text-left px-6 py-4 font-bold">उत्पाद</th>
                <th className="text-left px-6 py-4 font-bold">विशेषता</th>
                <th className="text-center px-6 py-4 font-bold">कीमत</th>
              </tr>
            </thead>
            <tbody>
              {productList.map((p, i) => (
                <tr key={i} className={i % 2 === 0 ? "bg-white" : "bg-gray-50"}>
                  <td className="px-6 py-4 font-medium text-gray-800">
                    {p.name}
                  </td>
                  <td className="px-6 py-4 text-gray-500 text-sm">{p.note}</td>
                  <td className="px-6 py-4 text-center">
                    <a
                      href="tel:9893705221"
                      className="bg-blue-600 text-white px-4 py-1.5 rounded-full text-sm font-bold hover:bg-blue-700 transition-colors"
                    >
                      पूछें
                    </a>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-center text-gray-400 text-xs mt-4">
          * कीमतें बाजार दर के अनुसार बदल सकती हैं। नवीनतम कीमत के लिए कॉल करें।
        </p>
      </div>
    </section>

    {/* Guarantee Banner */}
    <section className="bg-gradient-to-r from-blue-600 to-blue-800 text-white py-12 px-4 text-center">
      <h2 className="text-2xl font-bold mb-3">💰 सबसे कम कीमत की गारंटी</h2>
      <p className="text-blue-200 mb-6 max-w-2xl mx-auto">
        अगर कहीं और से कम कीमत मिले, तो हमें बताएं। हम और भी बेहतर कीमत देने की
        कोशिश करेंगे।
      </p>
      <a
        href="tel:9893705221"
        className="bg-yellow-400 text-blue-900 px-10 py-3 rounded-full text-lg font-bold hover:bg-yellow-300 transition-colors inline-block"
      >
        📞 9893705221 – अभी पूछें
      </a>
    </section>
  </>
);

export default Pricing;
