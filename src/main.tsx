import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./app";
import { PluginSettingsProvider } from "./hooks/use-plugin-settings";
import { PluginThemeProvider } from "./hooks/use-plugin-theme";
import { PluginTranslationProvider } from "./i18n/plugin-translation-provider";
import "./styles/index.css";

const container = document.getElementById("root");
if (!container) throw new Error("Failed to find the root element");

createRoot(container).render(
  <StrictMode>
    <PluginTranslationProvider>
      <PluginSettingsProvider>
        <PluginThemeProvider>
          <App />
        </PluginThemeProvider>
      </PluginSettingsProvider>
    </PluginTranslationProvider>
  </StrictMode>,
);
