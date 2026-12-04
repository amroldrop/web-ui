import { useCallback, useEffect, useState } from "react";
import type { Language } from "../i18n/types";

const STORAGE_KEY = "amroldrop-lang";

function getInitialLanguage(): Language {
  if (typeof window === "undefined") return "en";
  const params = new URLSearchParams(window.location.search);
  const urlLang = params.get("lang");
  if (urlLang === "fa" || urlLang === "en") return urlLang;
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored === "fa" || stored === "en") return stored;
  } catch {
    // Ignore storage errors
  }
  return "en";
}

export function useLanguage() {
  const [lang, setLangState] = useState<Language>(getInitialLanguage);

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "fa" ? "rtl" : "ltr";
    try {
      localStorage.setItem(STORAGE_KEY, lang);
    } catch {
      // Ignore storage errors
    }
  }, [lang]);

  const setLang = useCallback((next: Language) => {
    setLangState(next);
  }, []);

  const toggleLang = useCallback(() => {
    setLangState((prev) => (prev === "en" ? "fa" : "en"));
  }, []);

  return { lang, setLang, toggleLang, isRtl: lang === "fa" };
}
