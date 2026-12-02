import { useIsDarkTheme } from "../hooks/use-is-dark-theme";
import { useTranslation } from "../i18n";
import type { LoadState } from "../types";

interface StatusPanelProps {
  state: LoadState;
  errorMessage: string;
}

export function StatusPanel({ state, errorMessage }: StatusPanelProps) {
  const isDark = useIsDarkTheme();
  const t = useTranslation();

  const tone =
    state === "error"
      ? isDark
        ? "text-rose-200"
        : "text-rose-600"
      : isDark
        ? "text-white/70"
        : "text-slate-600";

  return (
    <section
      className={`rounded-xl border p-4 shadow-xl transition-colors ${
        isDark
          ? "border-white/10 bg-slate-900/60 shadow-black/40"
          : "border-slate-200 bg-white/60 shadow-black/10"
      }`}
    >
      <div
        className={`flex flex-col items-center justify-center rounded-2xl border border-dashed text-center transition-colors ${
          isDark ? "border-white/10 bg-white/5" : "border-slate-300 bg-slate-50"
        }`}
      >
        <p
          title={state === "error" && errorMessage ? errorMessage : undefined}
          className={`text-sm font-medium transition-colors ${tone}`}
        >
          {state !== "ready" && t(`status.${state}`)}
        </p>
      </div>
    </section>
  );
}
