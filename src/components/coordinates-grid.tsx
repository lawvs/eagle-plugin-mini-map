import { useIsDarkTheme } from "../hooks/use-is-dark-theme";
import { useTranslation } from "../i18n";
import type { Coordinates } from "../types";

interface CoordinatesGridProps {
  coordinates: Coordinates;
}

export function CoordinatesGrid({ coordinates }: CoordinatesGridProps) {
  const isDark = useIsDarkTheme();
  const t = useTranslation();
  const formattedLat = coordinates.latitude.toFixed(3);
  const formattedLng = coordinates.longitude.toFixed(3);
  const formattedAlt =
    coordinates.altitude != null
      ? t("coordinates.meters", { value: coordinates.altitude.toFixed(0) })
      : t("coordinates.unknown");

  return (
    <dl
      className={`hidden grid-cols-3 gap-3 text-xs transition-colors @[350px]:grid ${
        isDark ? "text-white/70" : "text-slate-600"
      }`}
    >
      <div
        className={`rounded-xl border p-3 transition-colors ${
          isDark ? "border-white/5 bg-white/5" : "border-slate-200 bg-slate-50"
        }`}
      >
        <dt
          className={`text-[11px] tracking-wide uppercase transition-colors ${
            isDark ? "text-white/50" : "text-slate-500"
          }`}
        >
          {t("coordinates.latitude")}
        </dt>
        <dd
          className={`text-base font-semibold transition-colors ${
            isDark ? "text-white" : "text-slate-900"
          }`}
        >
          {formattedLat}°
        </dd>
      </div>
      <div
        className={`rounded-xl border p-3 transition-colors ${
          isDark ? "border-white/5 bg-white/5" : "border-slate-200 bg-slate-50"
        }`}
      >
        <dt
          className={`text-[11px] tracking-wide uppercase transition-colors ${
            isDark ? "text-white/50" : "text-slate-500"
          }`}
        >
          {t("coordinates.longitude")}
        </dt>
        <dd
          className={`text-base font-semibold transition-colors ${
            isDark ? "text-white" : "text-slate-900"
          }`}
        >
          {formattedLng}°
        </dd>
      </div>
      <div
        className={`rounded-xl border p-3 transition-colors ${
          isDark ? "border-white/5 bg-white/5" : "border-slate-200 bg-slate-50"
        }`}
      >
        <dt
          className={`text-[11px] tracking-wide uppercase transition-colors ${
            isDark ? "text-white/50" : "text-slate-500"
          }`}
        >
          {t("coordinates.altitude")}
        </dt>
        <dd
          className={`text-base font-semibold transition-colors ${
            isDark ? "text-white" : "text-slate-900"
          }`}
        >
          {formattedAlt}
        </dd>
      </div>
    </dl>
  );
}
