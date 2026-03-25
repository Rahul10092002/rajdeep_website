import React from "react";

const stats = [
  { value: "10+", label: "वर्षों का अनुभव" },
  { value: "1000+", label: "संतुष्ट ग्राहक" },
  { value: "6+", label: "ब्रांड उपलब्ध" },
  { value: "24/7", label: "सहायता" },
];

const team = [
  {
    name: "नितेश (बबलू)",
    role: "मालिक / तकनीशियन",
    phone: "9893705221",
    icon: "👨‍🔧",
  },
  {
    name: "रविन्द्र (सोनू)",
    role: "तकनीशियन",
    phone: "9981885088",
    icon: "👨‍🔧",
  },
];

const features = [
  "सभी ब्रांड के इन्वर्टर और बैटरी",
  "ट्रैक्टर / कार बैटरी उपलब्ध",
  "Self (स्टार्टर) और Alternator रिपेयर",
  "उचित और पारदर्शी कीमत",
  "घर / खेत पर सर्विस उपलब्ध",
  "अनुभवी कारीगर",
];

const About = () => (
  <>
    {/* Header */}
    <section className="bg-gradient-to-br from-blue-700 to-blue-900 text-white py-16 px-4">
      <div className="max-w-4xl mx-auto text-center">
        <h1 className="text-4xl font-bold mb-4">हमारे बारे में</h1>
        <p className="text-blue-200 text-lg">
          राजदीप पावर पॉइंट — आपका भरोसेमंद पावर समाधान
        </p>
      </div>
    </section>

    {/* About content */}
    <section className="py-16 px-4 bg-white">
      <div className="max-w-5xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl font-bold text-gray-800 mb-6">
              हमारी कहानी
            </h2>
            <div className="space-y-4 text-gray-600 text-lg leading-relaxed">
              <p>
                🏪 <strong>राजदीप पावर पॉइंट</strong> एक विश्वसनीय और अनुभवी
                इलेक्ट्रॉनिक सेवा केंद्र है, जहां सभी प्रकार के इन्वर्टर, बैटरी
                और सोलर सिस्टम की बिक्री एवं मरम्मत की जाती है।
              </p>
              <p>
                💡 हम अपने ग्राहकों को बेहतर गुणवत्ता और उचित कीमत पर सेवाएं
                प्रदान करते हैं।
              </p>
              <p>
                🤝 वर्षों के अनुभव के साथ, हम ग्राहकों का विश्वास जीतने में सफल
                रहे हैं।
              </p>
            </div>
          </div>
          <div className="bg-blue-50 rounded-2xl p-8">
            <h3 className="text-xl font-bold text-gray-800 mb-6 text-center">
              हमारी विशेषताएं
            </h3>
            <ul className="space-y-3">
              {features.map((item, i) => (
                <li
                  key={i}
                  className="flex items-center space-x-3 text-gray-700"
                >
                  <span className="text-green-500 text-lg font-bold">✓</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>

    {/* Photo Gallery */}
    <section className="py-10 px-4 bg-gray-50">
      <div className="max-w-5xl mx-auto">
        <h2 className="text-2xl font-bold text-center text-gray-800 mb-6">
          हमारी दुकान और सर्विस
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {[
            {
              src: "https://content.jdmagicbox.com/v2/comp/delhi/z1/011pxx11.xx11.170225164526.x3z1/catalogue/battery-planet-jahangirpuri-industrial-area-delhi-inverter-battery-dealers-luminous-5cyxx10eqq-250.jpg",
              alt: "इन्वर्टर बैटरी दुकान",
            },
            {
              src: "https://content3.jdmagicbox.com/v2/comp/chennai/j5/044pxx44.xx44.100908125113.k6j5/catalogue/matha-auto-electrical-works-nanganallur-chennai-car-repair-and-services-fb5SAy6muI.jpg",
              alt: "ऑटो इलेक्ट्रिक सर्विस",
            },
            {
              src: "https://content.jdmagicbox.com/comp/palwal/dc/9999p1275.1275.100112231202.m3s9dc/catalogue/prahlad-battery-inverter-palwal-inverter-dealers-cnxx5mjtj3.jpg",
              alt: "बैटरी इन्वर्टर शॉप",
            },
          ].map((img, i) => (
            <div key={i} className="h-52 rounded-2xl overflow-hidden shadow-sm">
              <img
                src={img.src}
                alt={img.alt}
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
              />
            </div>
          ))}
        </div>
      </div>
    </section>

    {/* Stats */}
    <section className="bg-blue-600 text-white py-12 px-4">
      <div className="max-w-5xl mx-auto">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          {stats.map((s, i) => (
            <div key={i} className="p-4">
              <div className="text-4xl font-bold text-yellow-400 mb-2">
                {s.value}
              </div>
              <div className="text-blue-200 text-sm">{s.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>

    {/* Team */}
    <section className="py-16 px-4 bg-gray-50">
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="text-3xl font-bold text-gray-800 mb-3">हमारी टीम</h2>
        <div className="w-16 h-1 bg-blue-600 mx-auto mb-10 rounded-full"></div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 max-w-2xl mx-auto">
          {team.map((member, i) => (
            <div
              key={i}
              className="bg-white rounded-2xl p-8 shadow-sm text-center"
            >
              <div className="text-6xl mb-4">{member.icon}</div>
              <h3 className="text-xl font-bold text-gray-800 mb-1">
                {member.name}
              </h3>
              <p className="text-blue-600 text-sm mb-3 font-medium">
                {member.role}
              </p>
              <a
                href={`tel:${member.phone}`}
                className="text-gray-600 hover:text-blue-600 font-medium transition-colors"
              >
                📱 {member.phone}
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>

    {/* Address */}
    <section className="bg-white py-12 px-4">
      <div className="max-w-3xl mx-auto text-center">
        <h2 className="text-2xl font-bold text-gray-800 mb-4">📍 हमारा पता</h2>
        <p className="text-gray-600 text-lg">
          अंबिका कॉम्प्लेक्स, हरदेवलाला चौक, दसाई 
        </p>
        <p className="text-gray-500 mt-2">
          🕒 सुबह 9 बजे – शाम 8 बजे (सभी दिन)
        </p>
      </div>
    </section>
  </>
);

export default About;
