"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useSyncExternalStore,
  type ReactNode,
} from "react";

export type Language = "id" | "en";

const STORAGE_KEY = "siswanto-portfolio-lang";
const LANG_CHANGE_EVENT = "siswanto-lang-change";

function readClientLanguage(): Language {
  if (typeof window === "undefined") return "id";
  try {
    const params = new URLSearchParams(window.location.search);
    const urlLang = params.get("lang");
    if (urlLang === "en" || urlLang === "id") {
      return urlLang;
    }
    const stored = window.localStorage.getItem(STORAGE_KEY);
    if (stored === "en" || stored === "id") {
      return stored;
    }
  } catch {
    // Ignore storage access errors in restricted contexts
  }
  return "id";
}

let currentClientLang: Language | null = null;

function getSnapshot(): Language {
  if (currentClientLang === null) {
    currentClientLang = readClientLanguage();
  }
  return currentClientLang;
}

function getServerSnapshot(): Language {
  return "id";
}

function subscribe(callback: () => void) {
  if (typeof window === "undefined") return () => {};
  const handler = () => {
    currentClientLang = readClientLanguage();
    callback();
  };
  window.addEventListener(LANG_CHANGE_EVENT, handler);
  window.addEventListener("storage", handler);
  return () => {
    window.removeEventListener(LANG_CHANGE_EVENT, handler);
    window.removeEventListener("storage", handler);
  };
}

function writeClientLanguage(next: Language) {
  currentClientLang = next;
  if (typeof window !== "undefined") {
    try {
      window.localStorage.setItem(STORAGE_KEY, next);
      const url = new URL(window.location.href);
      if (url.searchParams.has("lang")) {
        url.searchParams.set("lang", next);
        window.history.replaceState({}, "", url.toString());
      }
    } catch {
      // Ignore storage/history errors
    }
    window.dispatchEvent(new Event(LANG_CHANGE_EVENT));
  }
}

interface LanguageContextValue {
  lang: Language;
  setLang: (lang: Language) => void;
  toggleLang: () => void;
}

const LanguageContext = createContext<LanguageContextValue>({
  lang: "id",
  setLang: () => {},
  toggleLang: () => {},
});

export function LanguageProvider({ children }: { children: ReactNode }) {
  const lang = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  const setLang = useCallback((next: Language) => {
    writeClientLanguage(next);
  }, []);

  const toggleLang = useCallback(() => {
    writeClientLanguage(lang === "id" ? "en" : "id");
  }, [lang]);

  useEffect(() => {
    document.documentElement.lang = lang;
    const path = window.location.pathname;
    if (path === "/" || path === "") {
      document.title = "Siswanto | Validation & Qualification Specialist";
    } else if (path.startsWith("/proyek/validasi-sterilisasi-depirogenasi")) {
      document.title =
        lang === "en"
          ? "Case Study: Thermal Sterilization & Depyrogenation Validation | Siswanto"
          : "Studi Kasus: Validasi Proses Sterilisasi Termal & Depirogenasi | Siswanto";
    }
  }, [lang]);

  return (
    <LanguageContext.Provider value={{ lang, setLang, toggleLang }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  return useContext(LanguageContext);
}
