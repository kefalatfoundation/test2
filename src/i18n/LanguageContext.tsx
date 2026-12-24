import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import type { Lang, LocalizedText } from '../data/kefalat';

interface LanguageContextValue {
  lang: Lang;
  setLang: (lang: Lang) => void;
  isRtl: boolean;
  t: (text: LocalizedText) => string;
}

const LanguageContext = createContext<LanguageContextValue | null>(null);

const STORAGE_KEY = 'kefalat-lang';

function getInitialLang(): Lang {
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (saved === 'nl' || saved === 'en' || saved === 'da') {
      return saved;
    }
  } catch {
    // Ignore storage errors
  }
  return 'nl';
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(getInitialLang);
  const isRtl = lang === 'da';

  useEffect(() => {
    document.documentElement.lang = lang === 'da' ? 'fa-AF' : lang;
    document.documentElement.dir = isRtl ? 'rtl' : 'ltr';
    try {
      window.localStorage.setItem(STORAGE_KEY, lang);
    } catch {
      // Ignore storage errors
    }
  }, [lang, isRtl]);

  const setLang = (next: Lang) => {
    setLangState(next);
  };

  const t = (text: LocalizedText) => text[lang];

  return (
    <LanguageContext.Provider value={{ lang, setLang, isRtl, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage(): LanguageContextValue {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return ctx;
}
