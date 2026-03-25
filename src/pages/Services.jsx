import React from "react";

const mainServices = [
  {
    icon: "🔧",
    title: "इन्वर्टर रिपेयर",
    desc: "सभी ब्रांड के इन्वर्टर की त्वरित और विश्वसनीय मरम्मत। पुराने और नए सभी मॉडल की सर्विस।",
    details: ["सभी ब्रांड", "त्वरित सर्विस", "उचित कीमत", "वारंटी सहित"],
  },
  {
    icon: "🔋",
    title: "बैटरी चार्ज और रिपेयर",
    desc: "बैटरी की जांच, डेसल्फेशन और मरम्मत। चार्जिंग समस्या का समाधान।",
    details: ["बैटरी टेस्टिंग", "डेसल्फेशन", "सेल रिप्लेसमेंट", "चार्जिंग ठीक"],
  },
  {
    icon: "⚙️",
    title: "Self / स्टार्टर रिपेयर",
    desc: "ट्रैक्टर, कार और अन्य वाहनों के स्टार्टर की मरम्मत। सभी मॉडल उपलब्ध।",
    details: ["तुरंत रिपेयर", "सभी वाहन मॉडल", "वायंडिंग जांच", "उचित शुल्क"],
  },
  {
    icon: "🔌",
    title: "Alternator रिपेयर",
    desc: "वाहन की चार्जिंग समस्या का तुरंत समाधान।",
    details: ["फ्री डायग्नोस्टिक", "वायंडिंग रिपेयर", "सभी मॉडल", "वारंटी"],
  },
  {
    icon: "🔄",
    title: "बैटरी एक्सचेंज",
    desc: "पुरानी बैटरी पर सर्वोत्तम दाम पाएं और नई बैटरी लें।",
    details: ["उचित मूल्यांकन", "तुरंत एक्सचेंज", "सभी ब्रांड", "नई वारंटी"],
  },
  {
    icon: "🛠️",
    title: "वायरिंग और इलेक्ट्रिक चेकअप",
    desc: "वाहन और घर की वायरिंग में फॉल्ट खोजना और ठीक करना।",
    details: [
      "फॉल्ट डिटेक्शन",
      "वायरिंग ठीक",
      "घर/खेत पर सर्विस",
      "इलेक्ट्रिक सेफ्टी",
    ],
  },
];

const process = [
  {
    step: "1",
    icon: "📞",
    title: "कॉल करें",
    desc: "हमें कॉल करें और समस्या बताएं",
  },
  {
    step: "2",
    icon: "🔍",
    title: "जांच",
    desc: "हमारे तकनीशियन समस्या की जांच करेंगे",
  },
  {
    step: "3",
    icon: "💰",
    title: "अनुमान",
    desc: "मरम्मत का अनुमानित खर्च बताया जाएगा",
  },
  {
    step: "4",
    icon: "✅",
    title: "समाधान",
    desc: "त्वरित और गुणवत्तापूर्ण सर्विस",
  },
];

const Services = () => (
  <>
    {/* Header */}
    <section className="bg-gradient-to-br from-blue-700 to-blue-900 text-white py-16 px-4">
      <div className="max-w-4xl mx-auto text-center">
        <h1 className="text-4xl font-bold mb-4">हमारी सेवाएं</h1>
        <p className="text-blue-200 text-lg">
          त्वरित, विश्वसनीय और उचित मूल्य पर सर्विस
        </p>
      </div>
    </section>

    {/* Services Grid */}
    <section className="py-16 px-4 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-800">
            क्या सेवाएं देते हैं?
          </h2>
          <div className="w-16 h-1 bg-blue-600 mx-auto mt-3 rounded-full"></div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {mainServices.map((service, i) => (
            <div
              key={i}
              className="bg-gray-50 rounded-2xl p-7 hover:bg-blue-50 transition-colors group"
            >
              <div className="text-5xl mb-4 group-hover:scale-110 transition-transform inline-block">
                {service.icon}
              </div>
              <h3 className="text-xl font-bold text-gray-800 mb-3">
                {service.title}
              </h3>
              <p className="text-gray-600 text-sm mb-4 leading-relaxed">
                {service.desc}
              </p>
              <ul className="space-y-1">
                {service.details.map((d, j) => (
                  <li
                    key={j}
                    className="text-sm text-gray-600 flex items-center space-x-2"
                  >
                    <span className="text-blue-600 text-xs">●</span>
                    <span>{d}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>

    {/* Home Service Highlight */}
    <section className="bg-gradient-to-r from-yellow-400 to-orange-400 py-14 px-4">
      <div className="max-w-4xl mx-auto text-center">
        <div className="text-5xl mb-4">🏠</div>
        <h2 className="text-3xl font-bold text-gray-900 mb-3">
          घर / खेत पर सर्विस उपलब्ध!
        </h2>
        <p className="text-gray-800 text-lg mb-6 max-w-xl mx-auto">
          दुकान पर आने की जरूरत नहीं। हमारे तकनीशियन आपके घर या खेत पर आकर
          सर्विस करेंगे।
        </p>
        <a
          href="tel:9893705221"
          className="bg-blue-700 text-white px-10 py-3 rounded-full text-lg font-bold hover:bg-blue-800 transition-colors shadow-md inline-block"
        >
          📞 अभी बुलाएं: 9893705221
        </a>
      </div>
    </section>

    {/* Process */}
    <section className="py-16 px-4 bg-white">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-800">सर्विस प्रक्रिया</h2>
          <p className="text-gray-500 mt-2">इतना आसान है!</p>
          <div className="w-16 h-1 bg-blue-600 mx-auto mt-3 rounded-full"></div>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {process.map((p, i) => (
            <div key={i} className="text-center">
              <div className="w-16 h-16 bg-blue-600 text-white rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-4 shadow-lg">
                {p.step}
              </div>
              <div className="text-3xl mb-2">{p.icon}</div>
              <h3 className="font-bold text-gray-800 mb-2">{p.title}</h3>
              <p className="text-sm text-gray-500">{p.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>

    {/* CTA */}
    <section className="bg-blue-600 py-12 px-4 text-white text-center">
      <h2 className="text-2xl font-bold mb-2">
        बैटरी या इन्वर्टर की कोई भी समस्या हो — आज ही संपर्क करें!
      </h2>
      <p className="text-blue-200 mb-6">🕒 सुबह 9 बजे – शाम 8 बजे | सभी दिन</p>
      <div className="flex flex-col sm:flex-row gap-4 justify-center">
        <a
          href="tel:9893705221"
          className="bg-yellow-400 text-blue-900 px-8 py-3 rounded-full font-bold hover:bg-yellow-300 transition-colors"
        >
          📞 नितेश: 9893705221
        </a>
        <a
          href="tel:9981885088"
          className="bg-white text-blue-700 px-8 py-3 rounded-full font-bold hover:bg-blue-50 transition-colors"
        >
          📞 रविन्द्र: 9981885088
        </a>
      </div>
    </section>
  </>
);

export default Services;
