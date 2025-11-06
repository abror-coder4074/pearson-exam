import React, { useEffect, useState } from "react";

const About = ({ language }) => {
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        const timer = setTimeout(() => setMounted(true), 150);
        return () => clearTimeout(timer);
    }, []);

    const aboutContent = {
        uz: {
            title: "Biz haqimizda",
            btntitle: "Malakali tayyorlov va test sinovlari.",
            btntitle2: "Raqamli sertifikatlar va testlar uchun tayyorlash.",
            desc: "Biz xalqaro imtihonlar bo‘yicha malakali tayyorlov kurslarini taklif qilamiz. TOEFL, Certiport va boshqa testlar uchun tayyorlaning. Bilimingizni sinab ko‘ring va orzular sari birinchi qadamni tashlang.",
        },
        ru: {
            title: "О нас",
            btntitle: "Квалифицированная подготовка и тестирование.",
            btntitle2: "Подготовка к цифровым сертификатам и тестам.",
            desc: "Мы предлагаем квалифицированные курсы подготовки к международным экзаменам. Подготовьтесь к TOEFL, Certiport и другим тестам. Проверьте свои знания и сделайте первый шаг к мечте.",
        },
        en: {
            title: "About Us",
            btntitle: "Qualified preparation and testing.",
            btntitle2: "Preparation for digital certificates and tests.",
            desc: "We offer professional preparation courses for international exams. Prepare for TOEFL, Certiport, and other tests. Test your knowledge and take the first step towards your dreams.",
        },
    };

    const content = aboutContent[language] || aboutContent.uz;

    return (
        <section className="relative w-full py-24 bg-blue-700 text-white overflow-hidden">
            <div className="absolute -top-10 -left-10 w-48 h-48 rounded-full bg-blue-200/30 blur-3xl animate-[float_12s_ease-in-out_infinite]"></div>
            <div className="absolute -bottom-10 -right-10 w-60 h-60 rounded-full bg-blue-300/20 blur-3xl animate-[float_15s_ease-in-out_infinite]"></div>

            <div className="relative max-w-6xl mx-auto px-6 md:px-8 text-center md:text-left">
                <h2
                    className={`text-3xl sm:text-4xl font-extrabold mb-6 transform transition-all duration-700 ${mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
                        }`}
                >
                    {content.title}
                </h2>
                <p
                    className={`text-lg text-white/60    sm:text-xl max-w-3xl transform transition-all duration-700 delay-200 ${mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
                        }`}
                >
                    {content.desc}
                </p>

                <div
                    className={`mt-12 grid grid-cols-1 md:grid-cols-3 gap-6 transform transition-all duration-700 delay-400 ${mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
                        }`}
                >
                    <div className="bg-white backdrop-blur-sm rounded-xl p-6 shadow-lg">
                        <h3 className="font-bold text-2xl text-blue-900 mb-2">TOEFL</h3>
                        <div className="text-gray-700 text-sm">
                            {content.btntitle}
                        </div>
                    </div>
                    <div className="bg-white backdrop-blur-sm rounded-xl p-6 shadow-lg">
                        <h3 className="font-bold text-2xl text-blue-900 mb-2">Certiport</h3>
                        <a href="#toefl">
                            <div className="text-gray-700 text-sm">
                                {content.btntitle2}
                            </div>
                        </a>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default About;
