import React from "react";
import { FaTelegramPlane, FaInstagram, FaFacebookF, FaGlobe, FaBars, FaTimes, FaChevronDown } from "react-icons/fa";

const Header = ({
    language,
    setLanguage,
    mobileNav,
    setMobileNav,
    openLang,
    setOpenLang,
    examsDropdown,
    setExamsDropdown,
    mobileExamsDropdown,
    setMobileExamsDropdown,
    locales,
    examsList
}) => {
    const t = locales[language];

    return (
        <header className="fixed top-0 left-0 w-full z-50 bg-linear-to-r from-[#002855] via-[#003D80] to-[#004C99] text-white shadow-lg">
            <div className="flex justify-between items-center px-4 sm:px-8 py-3 border-b border-blue-800">
                <div className="text-2xl sm:text-3xl font-extrabold cursor-pointer">
                    PEARSON<span className="uppercase text-[#FFD700]">Exams</span>
                </div>

                <div className="sm:hidden">
                    <button onClick={() => setMobileNav(!mobileNav)} className="text-white text-2xl">
                        {mobileNav ? <FaTimes /> : <FaBars />}
                    </button>
                </div>

                <div className="hidden sm:flex items-center gap-6">
                    <div className="flex gap-6 text-sm">
                        <span>📞 +998 99 627 99 99</span>
                        <span>✉️ info@pearsonexam</span>
                    </div>
                    <div className="flex gap-4 text-lg">
                        <FaTelegramPlane className="hover:text-[#FFD700] cursor-pointer" />
                        <FaInstagram className="hover:text-[#FFD700] cursor-pointer" />
                        <FaFacebookF className="hover:text-[#FFD700] cursor-pointer" />
                    </div>

                    <div className="relative">
                        <button
                            onClick={() => setOpenLang(!openLang)}
                            className="flex items-center gap-2 bg-white text-[#003366] px-3 py-1.5 rounded-md"
                        >
                            <FaGlobe /> {language.toUpperCase()}
                        </button>
                        {openLang && (
                            <div className="absolute right-0 mt-2 bg-white rounded-md text-[#003366] shadow-md">
                                {["uz", "ru", "en"].map(lang => (
                                    <button
                                        key={lang}
                                        onClick={() => {
                                            setLanguage(lang);
                                            setOpenLang(false);
                                        }}
                                        className={`block w-full text-left px-4 py-2 hover:bg-gray-100 ${language === lang ? "bg-gray-100 font-semibold" : ""}`}
                                    >
                                        {lang.toUpperCase()}
                                    </button>
                                ))}
                            </div>
                        )}
                    </div>
                </div>
            </div>

            <nav className="hidden sm:flex bg-[#002B5B]/90 px-8 py-3 justify-center items-center gap-8 uppercase font-medium relative">
                <a href="#home" className="hover:text-[#FFD700]">{t.home}</a>
                <a href="#about" className="hover:text-[#FFD700]">{t.about}</a>

                <div className="relative" onMouseEnter={() => setExamsDropdown(true)} onMouseLeave={() => setExamsDropdown(false)}>
                    <button className="flex items-center gap-1 uppercase hover:text-[#FFD700] transition">
                        {t.exams} <FaChevronDown className={`text-sm transition-transform ${examsDropdown ? "rotate-180" : ""}`} />
                    </button>

                    {examsDropdown && (
                        <div className="absolute top-full left-0 mt-2 bg-white text-[#003366] rounded-md shadow-lg py-2 w-44 z-50">
                            {examsList.map(exam => (
                                <a
                                    key={exam}
                                    href={`#${exam.toLowerCase()}`} // <--- mos id
                                    className="block px-4 py-2 hover:bg-[#E6F0FF]"
                                >
                                    {exam}
                                </a>
                            ))}
                        </div>
                    )}

                </div>

                <a href="#register" className="hover:text-[#FFD700]">{t.register}</a>
                <a href="#contact" className="hover:text-[#FFD700]">{t.contact}</a>
            </nav>

            {mobileNav && (
                <div className="sm:hidden bg-[#002B5B] text-white px-5 py-5">
                    <div className="flex flex-col gap-3 text-sm border-b border-[#004C99] pb-3">
                        <span>📞 +998 99 627 99 99</span>
                        <span>✉️ info@pearsonexam</span>
                    </div>

                    <div className="flex gap-5 text-lg mt-3 border-b border-[#004C99] pb-3">
                        <FaTelegramPlane className="hover:text-[#FFD700]" />
                        <FaInstagram className="hover:text-[#FFD700]" />
                        <FaFacebookF className="hover:text-[#FFD700]" />
                    </div>

                    <div className="mt-4 border-b border-[#004C99] pb-3">
                        <button
                            onClick={() => setOpenLang(!openLang)}
                            className="flex items-center justify-between w-full bg-white text-[#003366] px-3 py-2 rounded-md shadow-sm hover:bg-gray-100 transition"
                        >
                            <div className="flex items-center gap-2"><FaGlobe /> <span>{language.toUpperCase()}</span></div>
                            <FaChevronDown className={`transition-transform ${openLang ? "rotate-180" : ""}`} />
                        </button>
                        {openLang && (
                            <div className="mt-2 bg-white rounded-md shadow-md text-[#003366] overflow-hidden">
                                {["uz", "ru", "en"].map(lang => (
                                    <button
                                        key={lang}
                                        onClick={() => {
                                            setLanguage(lang);
                                            setOpenLang(false);
                                        }}
                                        className={`block w-full text-left px-4 py-2 hover:bg-[#E6F0FF] transition ${language === lang ? "bg-[#E6F0FF] font-semibold" : ""}`}
                                    >
                                        {lang.toUpperCase()}
                                    </button>
                                ))}
                            </div>
                        )}
                    </div>

                    <div className="flex flex-col gap-3 mt-4 uppercase font-medium">
                        <a href="#home" className="hover:text-[#FFD700]">{t.home}</a>
                        <a href="#about" className="hover:text-[#FFD700]">{t.about}</a>

                        <div>
                            <button
                                onClick={() => setMobileExamsDropdown(!mobileExamsDropdown)}
                                className="flex items-center justify-between uppercase w-full hover:text-[#FFD700]"
                            >
                                {t.exams}
                                <FaChevronDown className={`ml-2 transition-transform ${mobileExamsDropdown ? "rotate-180" : ""}`} />
                            </button>
                            {mobileExamsDropdown && (
                                <div className="flex flex-col ml-4 mt-2 gap-1">
                                    {examsList.map(exam => (
                                        <a key={exam} href={`#${exam.toLowerCase()}`} className="hover:text-[#FFD700]">{exam}</a>
                                    ))}
                                </div>
                            )}
                        </div>

                        <a href="register" className="hover:text-[#FFD700]">{t.register}</a>
                        <a href="contact" className="hover:text-[#FFD700]">{t.contact}</a>
                    </div>
                </div>
            )}
        </header>
    );
};

export default Header;
