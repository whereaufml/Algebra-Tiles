import React, { createContext, useContext, useEffect, useState } from 'react';
import { AppLanguage } from '../types/algebra';
import {
  WorkshopTextBundle,
  getWorkshopText,
  loadLanguagePreference,
  saveLanguagePreference,
} from './workshopI18n';

interface LanguageContextValue {
  lang: AppLanguage;
  setLang: (next: AppLanguage) => void;
  t: WorkshopTextBundle;
}

const LanguageContext = createContext<LanguageContextValue>({
  lang: 'en',
  setLang: () => {},
  t: getWorkshopText('en'),
});

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [lang, setLangState] = useState<AppLanguage>(() => loadLanguagePreference());

  useEffect(() => {
    saveLanguagePreference(lang);
    if (typeof document !== 'undefined') {
      document.documentElement.lang = lang;
    }
  }, [lang]);

  const setLang = (next: AppLanguage) => {
    setLangState(next);
  };

  return (
    <LanguageContext.Provider value={{ lang, setLang, t: getWorkshopText(lang) }}>
      {children}
    </LanguageContext.Provider>
  );
};

export function useLanguage(): LanguageContextValue {
  return useContext(LanguageContext);
}
