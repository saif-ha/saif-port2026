"use client";
import { useEffect } from "react";
import type { Locale } from "../../content/site";
export default function Language({ lang }: { lang: Locale }) {
  useEffect(() => {
    document.documentElement.lang = lang === "ar" ? "ar-TN" : lang;
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
  }, [lang]);
  return null;
}
