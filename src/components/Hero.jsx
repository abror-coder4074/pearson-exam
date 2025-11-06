import React from "react";

const Hero = ({ language, locales }) => {
    const t = locales[language];

    return (
        <section className="relative w-full h-screen bg-linear-to-br from-blue-900 via-blue-800 to-indigo-900 text-white flex items-center justify-center">
            <div className="max-w-4xl text-center px-6">
                <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold mb-6">
                    {t.heroTitle}
                </h1>
                <p className="text-lg sm:text-xl mb-8 text-blue-100">
                    {t.heroDesc}
                </p>
                <div className="flex justify-center gap-4 flex-wrap">
                    <a
                        href="#register"
                        className="bg-yellow-400 text-blue-900 px-6 py-3 rounded-full font-semibold hover:bg-yellow-300 transition"
                    >
                        {t.register}
                    </a>
                    <a
                        href="#about"
                        className="border border-white px-6 py-3 rounded-full font-semibold hover:bg-white hover:text-blue-900 transition"
                    >
                        {t.about}
                    </a>
                </div>
            </div>
        </section>
    );
};

export default Hero;
