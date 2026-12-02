import { render } from "@testing-library/react";
import type { ReactElement } from "react";
import { getBrowserTranslation } from "./browser";
import { TranslationContext } from "./index";

const t = getBrowserTranslation("en");

export function renderWithTranslations(ui: ReactElement) {
  return render(ui, {
    wrapper: ({ children }) => (
      <TranslationContext value={t}>{children}</TranslationContext>
    ),
  });
}
