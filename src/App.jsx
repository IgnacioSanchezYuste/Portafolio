import React, { useEffect } from 'react';
import Navbar from './components/Navbar';
import Header from './components/Header';
import About from './components/About';
import Highlights from './components/Highlights';
import Experience from './components/Experience';
import Education from './components/Education';
import Projects from './components/Projects';
import Skills from './components/Skills';
import Extras from './components/Extras';
import Contact from './components/Contact';
import Footer from './components/Footer';
import { Toaster } from './components/ui/toaster';
import { langPath, useLanguage } from './context/LanguageContext';

const SITE = 'https://ignaciosanchezyuste.es';

function App() {
  const { lang } = useLanguage();

  useEffect(() => {
    document.title =
      lang === 'es'
        ? 'Ignacio Sánchez Yuste — Desarrollador Full-Stack'
        : 'Ignacio Sánchez Yuste — Full-Stack Developer';

    const description =
      lang === 'es'
        ? 'Portfolio de Ignacio Sánchez Yuste, desarrollador Full-Stack y co-fundador de Hyperfocus. Desarrollador de la web oficial de La Velada del Año VI. Apps, APIs, IA y automatización.'
        : 'Portfolio of Ignacio Sánchez Yuste, Full-Stack developer and co-founder of Hyperfocus. Developer of the official La Velada del Año VI website. Apps, APIs, AI and automation.';

    let meta = document.querySelector('meta[name="description"]');
    if (!meta) {
      meta = document.createElement('meta');
      meta.name = 'description';
      document.head.appendChild(meta);
    }
    meta.content = description;

    // Keep canonical and social tags pointing at the URL of the current language.
    const url = `${SITE}${langPath(lang)}`;
    const set = (selector, attr, value) => {
      const el = document.querySelector(selector);
      if (el) el.setAttribute(attr, value);
    };
    set('link[rel="canonical"]', 'href', url);
    set('meta[property="og:url"]', 'content', url);
    set('meta[property="og:locale"]', 'content', lang === 'en' ? 'en_US' : 'es_ES');
    set('meta[property="og:locale:alternate"]', 'content', lang === 'en' ? 'es_ES' : 'en_US');
  }, [lang]);

  return (
    <>
      <div className="grain" aria-hidden="true" />
      <Navbar />
      <main>
        <Header />
        <About />
        <Highlights />
        <Experience />
        <Education />
        <Projects />
        <Skills />
        <Extras />
        <Contact />
      </main>
      <Footer />
      <Toaster />
    </>
  );
}

export default App;
