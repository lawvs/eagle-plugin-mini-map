import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./app";
import { eagle } from "./eagle";
import { IN_EAGLE } from "./eagle/env";
import { PluginSettingsProvider } from "./hooks/use-plugin-settings";
import { PluginThemeProvider } from "./hooks/use-plugin-theme";
import { resolveLocale, TranslationContext, type Translate } from "./i18n";
import "./styles/index.css";

const container = document.getElementById("root");
if (!container) throw new Error("Failed to find the root element");
const root = createRoot(container);

function renderPlugin(locale: string, t: Translate) {
  document.documentElement.lang = locale;
  document.title = t("manifest.app.name");
  root.render(
    <StrictMode>
      <TranslationContext value={t}>
        <PluginSettingsProvider>
          <PluginThemeProvider>
            <App />
          </PluginThemeProvider>
        </PluginSettingsProvider>
      </TranslationContext>
    </StrictMode>,
  );
}

if (IN_EAGLE) {
  // Eagle loads the manifest's _locales and supplies i18next at plugin creation.
  // https://developer.eagle.cool/plugin-api/tutorial/i18n
  eagle.onPluginCreate(() => {
    const { i18next } = window;
    const render = (language: string) =>
      renderPlugin(resolveLocale([language]), i18next.t.bind(i18next));
    render(eagle.app.locale);
    i18next.on?.("languageChanged", render);
  });
} else {
  void import("./i18n/browser").then(({ getBrowserTranslation }) => {
    const render = () => {
      const locale = resolveLocale(navigator.languages);
      renderPlugin(locale, getBrowserTranslation(locale));
    };
    render();
    window.addEventListener("languagechange", render);
  });
}
