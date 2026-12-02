import { createInstance } from "i18next";
import en from "../../public/_locales/en.json";
import ja from "../../public/_locales/ja_JP.json";
import zhCN from "../../public/_locales/zh_CN.json";
import zhTW from "../../public/_locales/zh_TW.json";
import type { Locale, Translate } from "./index";

const resources = {
  en: { translation: en },
  "ja-JP": { translation: ja },
  "zh-CN": { translation: zhCN },
  "zh-TW": { translation: zhTW },
} satisfies Record<Locale, { translation: typeof en }>;

// Only the standalone web demo needs its own i18next instance.
const i18n = createInstance();
void i18n.init({
  resources,
  fallbackLng: "en",
  initAsync: false,
  interpolation: { escapeValue: false },
});

export function getBrowserTranslation(locale: Locale): Translate {
  return i18n.getFixedT(locale);
}
