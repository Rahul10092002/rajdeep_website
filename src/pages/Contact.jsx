import React, { useState } from "react";

const contactInfo = [
  {
    icon: "📍",
    title: "पता",
    lines: ["अंबिका कॉम्प्लेक्स,", "हरदेवलाला चौक, दसाई "],
  },
  {
    icon: "📱",
    title: "संपर्क नंबर",
    lines: ["नितेश (बबलू): 9893705221", "रविन्द्र (सोनू): 9981885088"],
    hrefs: ["tel:9893705221", "tel:9981885088"],
  },
  {
    icon: "🕒",
    title: "समय",
    lines: ["सुबह 9 बजे – शाम 8 बजे", "सभी दिन (छुट्टी नहीं)"],
  },
];

const Contact = () => {
  const [form, setForm] = useState({ name: "", phone: "", message: "" });
  const [sent, setSent] = useState(false);

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    const msg = `नमस्ते! मेरा नाम ${form.name} है।\nमोबाइल: ${form.phone}\n\nसंदेश: ${form.message}`;
    const url = `https://wa.me/919893705221?text=${encodeURIComponent(msg)}`;
    window.open(url, "_blank", "noopener,noreferrer");
    setSent(true);
    setTimeout(() => setSent(false), 5000);
  };

  return (
    <>
      {/* Header */}
      <section className="bg-gradient-to-br from-blue-700 to-blue-900 text-white py-16 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl font-bold mb-4">संपर्क करें</h1>
          <p className="text-blue-200 text-lg">
            हम आपकी सहायता के लिए तैयार हैं
          </p>
        </div>
      </section>

      {/* Info + Form */}
      <section className="py-16 px-4 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Info */}
            <div>
              <h2 className="text-2xl font-bold text-gray-800 mb-8">
                संपर्क जानकारी
              </h2>
              <div className="space-y-4">
                {contactInfo.map((info, i) => (
                  <div
                    key={i}
                    className="flex items-start space-x-4 p-5 bg-gray-50 rounded-2xl"
                  >
                    <div className="text-3xl">{info.icon}</div>
                    <div>
                      <h3 className="font-bold text-gray-800 mb-1">
                        {info.title}
                      </h3>
                      {info.lines.map((line, j) =>
                        info.hrefs ? (
                          <a
                            key={j}
                            href={info.hrefs[j]}
                            className="block text-blue-600 hover:underline font-medium"
                          >
                            {line}
                          </a>
                        ) : (
                          <p key={j} className="text-gray-600">
                            {line}
                          </p>
                        ),
                      )}
                    </div>
                  </div>
                ))}
              </div>

              {/* Call Buttons */}
              <div className="mt-8 space-y-3">
                <a
                  href="tel:9893705221"
                  className="flex items-center justify-center space-x-2 bg-blue-600 text-white w-full py-4 rounded-2xl font-bold text-lg hover:bg-blue-700 transition-colors"
                >
                  <span>📞</span>
                  <span>नितेश (बबलू): 9893705221</span>
                </a>
                <a
                  href="tel:9981885088"
                  className="flex items-center justify-center space-x-2 bg-blue-600 text-white w-full py-4 rounded-2xl font-bold text-lg hover:bg-blue-700 transition-colors"
                >
                  <span>📞</span>
                  <span>रविन्द्र (सोनू): 9981885088</span>
                </a>
                <a
                  href="https://wa.me/919893705221"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center space-x-2 bg-green-500 text-white w-full py-4 rounded-2xl font-bold text-lg hover:bg-green-600 transition-colors"
                >
                  <span>💬</span>
                  <span>WhatsApp पर संपर्क करें</span>
                </a>
              </div>
            </div>

            {/* Contact Form */}
            <div>
              <h2 className="text-2xl font-bold text-gray-800 mb-8">
                संदेश भेजें (WhatsApp)
              </h2>
              <form
                onSubmit={handleSubmit}
                className="space-y-5 bg-blue-50 p-8 rounded-2xl"
              >
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2">
                    नाम <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    required
                    maxLength={60}
                    placeholder="आपका नाम"
                    className="w-full border-2 border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:border-blue-500 bg-white"
                  />
                </div>
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2">
                    मोबाइल नंबर <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    value={form.phone}
                    onChange={handleChange}
                    required
                    pattern="[6-9][0-9]{9}"
                    maxLength={10}
                    placeholder="10 अंकों का मोबाइल नंबर"
                    className="w-full border-2 border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:border-blue-500 bg-white"
                  />
                </div>
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2">
                    संदेश <span className="text-red-500">*</span>
                  </label>
                  <textarea
                    name="message"
                    value={form.message}
                    onChange={handleChange}
                    required
                    rows={4}
                    maxLength={500}
                    placeholder="आपका संदेश यहां लिखें..."
                    className="w-full border-2 border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:border-blue-500 bg-white resize-none"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full bg-green-500 text-white py-4 rounded-xl font-bold text-lg hover:bg-green-600 transition-colors shadow-md"
                >
                  💬 WhatsApp पर भेजें
                </button>
                {sent && (
                  <p className="text-green-600 text-center font-medium">
                    ✅ WhatsApp खुल रहा है...
                  </p>
                )}
                <p className="text-xs text-gray-500 text-center">
                  यह फॉर्म WhatsApp पर संदेश भेजेगा
                </p>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Map */}
      <section className="py-12 px-4 bg-gray-50">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-2xl font-bold text-gray-800 mb-2 text-center">
            📍 हमारी दुकान कहां है?
          </h2>
          <p className="text-center text-gray-500 mb-6">
            अंबिका कॉम्प्लेक्स, हरदेवलाला चौक, दसाई
          </p>
          <div className="rounded-2xl overflow-hidden border border-gray-200 shadow-sm">
            <iframe
              title="राजदीप पावर पॉइंट लोकेशन"
              src="https://maps.google.com/maps?q=Ambika+Complex+Hardevlala+Chowk+Dasai+Madhya+Pradesh&output=embed"
              width="100%"
              height="350"
              style={{ border: 0 }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
          <div className="text-center mt-5">
            <a
              href="https://maps.app.goo.gl/mufe3eCT5LPeCv3N9"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block bg-blue-600 text-white px-8 py-3 rounded-full font-bold hover:bg-blue-700 transition-colors shadow-sm"
            >
              🗺️ Google Maps पर देखें
            </a>
          </div>
        </div>
      </section>
    </>
  );
};

export default Contact;
