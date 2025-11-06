import React, { useState } from "react";
import Header from "./components/Header";
import Hero from "./components/Hero";
import About from "./components/About";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

const locales = {
  uz: {
    home: "Bosh sahifa",
    about: "Biz haqimizda",
    exams: "Imtihonlar",
    contact: "Kontakt",
    register: "Royxatdan o'tish",
    heroTitle: "Professional imtihonlar bilan kelajak sari!",
    heroDesc: "TOEFL, Certiport va boshqa xalqaro imtihonlarga tayyorlaning.",
    aboutTitle: "Biz haqimizda",
    aboutDesc: "Sizga malakali instruktorlar va interaktiv materiallar bilan yordam beramiz.",
  },
  ru: {
    home: "Главная",
    about: "О нас",
    exams: "Экзамены",
    register: "Регистратция",
    contact: "Контакты",
    heroTitle: "Профессиональные экзамены для вашего будущего!",
    heroDesc: "Подготовьтесь к TOEFL, Certiport и другим международным экзаменам.",
    aboutTitle: "О нас",
    aboutDesc: "Мы предоставляем квалифицированных инструкторов и интерактивные материалы.",
  },
  en: {
    home: "Home",
    about: "About",
    exams: "Exams",
    register: "Register",
    contact: "Contact",
    heroTitle: "Professional exams for your future!",
    heroDesc: "Prepare for TOEFL, Certiport and other international exams.",
    aboutTitle: "About Us",
    aboutDesc: "We provide skilled instructors and interactive materials to help you succeed.",
  },
};

const examsList = ["TOEFL", "Certiport"];

function App() {
  const [language, setLanguage] = useState("uz");
  const [mobileNav, setMobileNav] = useState(false);
  const [openLang, setOpenLang] = useState(false);
  const [examsDropdown, setExamsDropdown] = useState(false);
  const [mobileExamsDropdown, setMobileExamsDropdown] = useState(false);

  return (
    <>
      <Header
        language={language}
        setLanguage={setLanguage}
        mobileNav={mobileNav}
        setMobileNav={setMobileNav}
        openLang={openLang}
        setOpenLang={setOpenLang}
        examsDropdown={examsDropdown}
        setExamsDropdown={setExamsDropdown}
        mobileExamsDropdown={mobileExamsDropdown}
        setMobileExamsDropdown={setMobileExamsDropdown}
        locales={locales}
        examsList={examsList}
      />
      <Hero language={language} locales={locales} />
      <About language={language} locales={locales} />
      <Contact language={language} locales={locales} />
      <Footer language={language} locales={locales} />
    </>
  );
}

export default App;
