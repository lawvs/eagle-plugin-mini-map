import { useSyncExternalStore, type PropsWithChildren } from "react";
import { eagle } from "../eagle";
import { IN_EAGLE } from "../eagle/env";
import {
  resolveLocale,
  TranslationContext,
  type Locale,
  type Translate,
} from "./index";

const listeners = new Set<() => void>();
let currentTranslation: Translate | null = null;

function publishTranslation(locale: Locale, t: Translate) {
  document.documentElement.lang = locale;
  document.title = t("manifest.app.name");
  currentTranslation = t;
  listeners.forEach((listener) => listener());
}

if (IN_EAGLE) {
  // Eagle provides i18next at plugin creation, which can precede React's subscription.
  // https://developer.eagle.cool/plugin-api/tutorial/i18n
  eagle.onPluginCreate(() => {
    const { i18next } = window;
    const updateLanguage = (language: string) =>
      publishTranslation(resolveLocale([language]), i18next.t.bind(i18next));
    updateLanguage(eagle.app.locale);
    i18next.on?.("languageChanged", updateLanguage);
  });
} else {
  void import("./browser").then(({ getBrowserTranslation }) => {
    const updateLanguage = () => {
      const locale = resolveLocale(navigator.languages);
      publishTranslation(locale, getBrowserTranslation(locale));
    };
    updateLanguage();
    window.addEventListener("languagechange", updateLanguage);
  });
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

function getSnapshot() {
  return currentTranslation;
}

function usePluginTranslations() {
  return useSyncExternalStore(subscribe, getSnapshot);
}

export function PluginTranslationProvider({ children }: PropsWithChildren) {
  const t = usePluginTranslations();
  if (!t) return null;
  return <TranslationContext value={t}>{children}</TranslationContext>;
}
