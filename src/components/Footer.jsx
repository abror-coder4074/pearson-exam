import React from "react";
import { FaTelegramPlane, FaInstagram, FaFacebookF } from "react-icons/fa";

const Footer = ({ language, locales }) => {
  const t = locales[language];

  return (
    <footer className="bg-[#002B5B] text-white py-12">
      <div className="max-w-6xl mx-auto px-6 grid sm:grid-cols-3 gap-8">
        {/* About Section */}
        <div>
          <h3 className="text-3xl font-bold mb-4">PEARSON<span className="text-amber-300">EXAMS</span></h3>
          <p className="text-gray-300">
            {t.footerDesc || "Professional exams for your future. Prepare for TOEFL, IELTS, Certiport and more."}
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-2xl font-bold mb-4">Quick Links</h3>
          <ul className="flex flex-col gap-2">
            <li>
              <a href="#home" className="hover:text-yellow-400 transition">
                {t.home}
              </a>
            </li>
            <li>
              <a href="#about" className="hover:text-yellow-400 transition">
                {t.about}
              </a>
            </li>
            <li>
              <a href="#exams" className="hover:text-yellow-400 transition">
                {t.exams}
              </a>
            </li>
            <li>
              <a href="#register" className="hover:text-yellow-400 transition">
                {t.register}
              </a>
            </li>
            <li>
              <a href="#contact" className="hover:text-yellow-400 transition">
                {t.contact}
              </a>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="text-xl font-bold mb-4">Contact</h3>
          <p className="text-gray-300 mb-2">📞 +998 99 627 99 99</p>
          <p className="text-gray-300 mb-4">✉️ info@certiport.uz</p>
          <div className="flex gap-4 text-2xl">
            <a href="#" className="hover:text-yellow-400 transition">
              <FaTelegramPlane />
            </a>
            <a href="#" className="hover:text-yellow-400 transition">
              <FaInstagram />
            </a>
            <a href="#" className="hover:text-yellow-400 transition">
              <FaFacebookF />
            </a>
          </div>
        </div>
      </div>

      <div className="mt-12 border-t border-gray-700 pt-6 text-center text-gray-400 text-sm">
        &copy; {new Date().getFullYear()} PEARSON Exams. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
