import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./app";
import { PluginSettingsProvider } from "./hooks/use-plugin-settings";
import { PluginThemeProvider } from "./hooks/use-plugin-theme";
import {
  observeTranslations,
  TranslationContext,
  type Translate,
} from "./i18n";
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

observeTranslations(renderPlugin);
