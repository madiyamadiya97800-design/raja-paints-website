"use client";

import React, { createContext, useContext, useEffect, useState, useCallback } from "react";
import { dict } from "@/lib/i18n";

const AppContext = createContext(null);

export function AppProviders({ children }) {
  const [theme, setTheme] = useState("light");
  const [lang, setLang] = useState("en");
  const [toast, setToast] = useState(null);

  useEffect(() => {
    try {
      const savedTheme = localStorage.getItem("raja_theme") || "light";
      const savedLang = localStorage.getItem("raja_lang") || "en";
      setTheme(savedTheme);
      setLang(savedLang);
      document.documentElement.classList.toggle("dark", savedTheme === "dark");
    } catch {
      document.documentElement.classList.remove("dark");
    }
  }, []);

  const toggleTheme = useCallback(() => {
    setTheme((prev) => {
      const next = prev === "dark" ? "light" : "dark";
      document.documentElement.classList.toggle("dark", next === "dark");
      try { localStorage.setItem("raja_theme", next); } catch {}
      return next;
    });
  }, []);

  const toggleLang = useCallback(() => {
    setLang((prev) => {
      const next = prev === "en" ? "hi" : "en";
      try { localStorage.setItem("raja_lang", next); } catch {}
      return next;
    });
  }, []);

  const showToast = useCallback((message) => {
    setToast({ message, id: Date.now() });
    setTimeout(() => setToast(null), 3000);
  }, []);

  const t = dict[lang] || dict.en;

  return (
    <AppContext.Provider value={{ theme, toggleTheme, lang, toggleLang, t, showToast }}>
      {children}
      {toast && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-20 left-1/2 z-[1200] -translate-x-1/2 rounded-full border border-[#f6911d]/70 bg-[#0e1b33] px-5 py-2.5 text-sm font-medium text-white shadow-2xl md:bottom-8"
        >
          <span className="mr-2 inline-block h-2 w-2 rounded-full bg-[#f6911d]" />
          {toast.message}
        </div>
      )}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error("useApp must be used inside AppProviders");
  return ctx;
}
