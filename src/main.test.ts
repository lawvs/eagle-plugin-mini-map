// @vitest-environment jsdom

import { act, screen } from "@testing-library/react";
import { createInstance } from "i18next";
import { expect, it, vi } from "vitest";
import zhTW from "../public/_locales/zh_TW.json";
import { mockEagle } from "./eagle/mock";

it("opens in Eagle's language even when the browser uses English", async () => {
  document.body.innerHTML = '<div id="root"></div>';
  const host = createInstance();
  await host.init({
    lng: "zh_TW",
    resources: { zh_TW: { translation: zhTW } },
  });
  vi.stubGlobal("eagle", {
    ...mockEagle,
    app: { ...mockEagle.app, locale: "zh_TW" },
    item: { getSelected: () => Promise.resolve([]) },
  });
  vi.stubGlobal("i18next", host);
  try {
    await act(async () => {
      await import("./main");
    });
    expect(screen.getByRole("button", { name: "設定" })).toBeTruthy();
    expect(document.documentElement.lang).toBe("zh-TW");
  } finally {
    vi.unstubAllGlobals();
  }
});
