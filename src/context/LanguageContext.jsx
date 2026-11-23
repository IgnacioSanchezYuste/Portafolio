import { createContext, useContext, useEffect, useState } from 'react';
import { translations } from '../i18n/translations';

const LanguageContext = createContext(null);

// The URL decides the language: `/` is Spanish, `/en/` is English.
export const langPath = (lang) => (lang === 'en' ? '/en/' : '/');

const isEnPath = (pathname) => /^\/en(\/|$)/.test(pathname);

const langFromLocation = () => (isEnPath(window.location.pathname) ? 'en' : 'es');

export function LanguageProvider({ children, initialLang }) {
  const [lang, setLangState] = useState(() =>
    initialLang || (typeof window === 'undefined' ? 'es' : langFromLocation())
  );

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  // Keep state in sync with browser back/forward after a toggle.
  useEffect(() => {
    const onPop = () => setLangState(langFromLocation());
    window.addEventListener('popstate', onPop);
    return () => window.removeEventListener('popstate', onPop);
  }, []);

  const setLang = (next) => {
    if (next === lang) return;
    try {
      localStorage.setItem('lang', next);
    } catch (e) {
      /* storage unavailable */
    }
    window.history.pushState(null, '', langPath(next) + window.location.hash);
    setLangState(next);
  };

  const toggle = () => setLang(lang === 'es' ? 'en' : 'es');
  const value = { lang, setLang, toggle, t: translations[lang] };

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error('useLanguage must be used within LanguageProvider');
  return ctx;
}
