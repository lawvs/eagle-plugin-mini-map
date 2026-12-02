import type { TFunction } from "i18next";
import { createContext, useContext } from "react";
import type en from "../../public/_locales/en.json";
import { eagle } from "../eagle";
import { IN_EAGLE } from "../eagle/env";

declare module "i18next" {
  interface CustomTypeOptions {
    resources: { translation: typeof en };
  }
}

export type Translate = TFunction;
export const TranslationContext = createContext<Translate | null>(null);

export function useTranslation(): Translate {
  const t = useContext(TranslationContext);
  if (!t) throw new Error("Missing translation provider");
  return t;
}

function resolveLocale(languages: readonly string[]) {
  for (const language of languages) {
    // Eagle uses underscores; browsers use BCP 47 tags such as zh-Hant-HK.
    const locale = new Intl.Locale(language.replace("_", "-"));
    switch (locale.language) {
      case "en":
        return "en";
      case "ja":
        return "ja-JP";
      case "zh":
        return locale.maximize().script === "Hant" ? "zh-TW" : "zh-CN";
    }
  }
  return "en";
}

export type Locale = ReturnType<typeof resolveLocale>;

export function observeTranslations(
  notify: (locale: Locale, t: Translate) => void,
): void {
  if (IN_EAGLE) {
    // Eagle loads the manifest's _locales and supplies i18next at plugin creation.
    // https://developer.eagle.cool/plugin-api/tutorial/i18n
    eagle.onPluginCreate(() => {
      const { i18next } = window;
      const publish = (language: string) =>
        notify(resolveLocale([language]), i18next.t.bind(i18next));
      publish(eagle.app.locale);
      i18next.on?.("languageChanged", publish);
    });
  } else {
    void import("./browser").then(({ getBrowserTranslation }) => {
      const publish = () => {
        const locale = resolveLocale(navigator.languages);
        notify(locale, getBrowserTranslation(locale));
      };
      publish();
      window.addEventListener("languagechange", publish);
    });
  }
}
