import React from "react";

const StickyBar = () => (
  <div className="fixed bottom-0 left-0 right-0 z-40 md:hidden bg-white border-t border-gray-200 shadow-lg">
    <div className="flex">
      <a
        href="tel:9893705221"
        className="flex-1 flex items-center justify-center gap-2 bg-green-500 text-white py-4 text-base font-bold hover:bg-green-600 transition-colors"
      >
        📞 कॉल करें
      </a>
      <a
        href="https://wa.me/919893705221?text=%E0%A4%A8%E0%A4%AE%E0%A4%B8%E0%A5%8D%E0%A4%A4%E0%A5%87!%20%E0%A4%AE%E0%A5%81%E0%A4%9D%E0%A5%87%20%E0%A4%9C%E0%A4%BE%E0%A4%A8%E0%A4%95%E0%A4%BE%E0%A4%B0%E0%A5%80%20%E0%A4%9A%E0%A4%BE%E0%A4%B9%E0%A4%BF%E0%A4%8F"
        target="_blank"
        rel="noopener noreferrer"
        className="flex-1 flex items-center justify-center gap-2 bg-blue-600 text-white py-4 text-base font-bold hover:bg-blue-700 transition-colors"
      >
        💬 WhatsApp
      </a>
    </div>
  </div>
);

export default StickyBar;
