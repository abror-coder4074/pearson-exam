import React from "react";
import { FaTelegramPlane, FaInstagram, FaFacebookF } from "react-icons/fa";

const Contact = ({ language, locales }) => {
    const t = locales[language];

    return (
        <section
            id="contact"
            className="py-24 bg-linear-to-r from-[#002855] via-[#003D80] to-[#004C99] text-white"
        >
            <div className="max-w-5xl mx-auto px-6 text-center">
                <h2 className="text-4xl sm:text-5xl font-extrabold mb-12">
                    {t.contact}
                </h2>

                <div className="grid sm:grid-cols-2 gap-8">
                    <div className="bg-white text-[#003366] rounded-2xl shadow-lg p-8 flex flex-col items-center hover:scale-105 transition-transform duration-300">
                        <p className="text-xl sm:text-2xl font-semibold mb-4">📞 Phone</p>
                        <p className="text-lg sm:text-xl">{t.phone || "+998 99 627 99 99"}</p>
                    </div>

                    <div className="bg-white text-[#003366] rounded-2xl shadow-lg p-8 flex flex-col items-center hover:scale-105 transition-transform duration-300">
                        <p className="text-xl sm:text-2xl font-semibold mb-4">✉️ Email</p>
                        <p className="text-lg sm:text-xl">{t.email || "info@certiport.uz"}</p>
                    </div>
                </div>

                <div className="flex justify-center gap-6 mt-12">
                    <a
                        href="#"
                        className="bg-white text-[#003366] p-4 rounded-full shadow-lg hover:bg-yellow-400 hover:text-white transition-colors duration-300 text-2xl"
                    >
                        <FaTelegramPlane />
                    </a>
                    <a
                        href="#"
                        className="bg-white text-[#003366] p-4 rounded-full shadow-lg hover:bg-yellow-400 hover:text-white transition-colors duration-300 text-2xl"
                    >
                        <FaInstagram />
                    </a>
                    <a
                        href="#"
                        className="bg-white text-[#003366] p-4 rounded-full shadow-lg hover:bg-yellow-400 hover:text-white transition-colors duration-300 text-2xl"
                    >
                        <FaFacebookF />
                    </a>
                </div>
            </div>
        </section>
    );
};

export default Contact;
