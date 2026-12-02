import type { TFunction } from "i18next";
import { createContext, useContext } from "react";
import type en from "../../public/_locales/en.json";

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

export function resolveLocale(languages: readonly string[]) {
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
