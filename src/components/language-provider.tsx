"use client";

import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import {
  defaultLanguage,
  isLanguage,
  languages,
  translations,
  type Direction,
  type Language,
} from "@/lib/translations";

type LanguageContextValue = {
  language: Language;
  direction: Direction;
  setLanguage: (language: Language) => void;
  t: (typeof translations)[Language];
};

const LanguageContext = createContext<LanguageContextValue | null>(null);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguageState] = useState<Language>(defaultLanguage);

  useEffect(() => {
    const storedLanguage = window.localStorage.getItem("noa-beauty-language");

    if (isLanguage(storedLanguage)) {
      const frame = window.requestAnimationFrame(() => {
        setLanguageState(storedLanguage);
      });

      return () => window.cancelAnimationFrame(frame);
    }
  }, []);

  const direction = languages[language].dir;

  useEffect(() => {
    document.documentElement.lang = language;
    document.documentElement.dir = direction;
    window.localStorage.setItem("noa-beauty-language", language);
  }, [direction, language]);

  const value = useMemo(
    () => ({
      language,
      direction,
      setLanguage: setLanguageState,
      t: translations[language],
    }),
    [direction, language],
  );

  return (
    <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);

  if (!context) {
    throw new Error("useLanguage must be used inside LanguageProvider");
  }

  return context;
}
