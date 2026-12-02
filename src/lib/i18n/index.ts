import { ar } from "./ar";
import { en } from "./en";
import type { Dictionary, Locale, PageRoute } from "./types";

export type { Dictionary, Locale, PageRoute };

export function getDictionary(locale: Locale): Dictionary {
  return locale === "ar" ? ar : en;
}

export function getPageHref(locale: Locale, page: PageRoute): string {
  if (locale === "ar") {
    return page === "home" ? "/ar" : "/ar/solutions";
  }
  return page === "home" ? "/" : "/solutions";
}

export function getSwitchLocaleHref(locale: Locale, page: PageRoute): string {
  const targetLocale: Locale = locale === "en" ? "ar" : "en";
  return getPageHref(targetLocale, page);
}
