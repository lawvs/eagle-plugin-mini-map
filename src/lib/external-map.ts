import { z } from "zod";
import type { Coordinates } from "../types";

export const externalMapProviderSchema = z.enum([
  "openstreetmap",
  "google",
  "apple",
  "amap",
  "baidu",
]);
export type ExternalMapProvider = z.infer<typeof externalMapProviderSchema>;

export function buildExternalMapUrl(
  provider: ExternalMapProvider,
  { latitude, longitude }: Coordinates,
  locationLabel: string,
): string {
  switch (provider) {
    case "openstreetmap": {
      const url = new URL("https://www.openstreetmap.org/");
      url.searchParams.set("mlat", String(latitude));
      url.searchParams.set("mlon", String(longitude));
      url.searchParams.set("zoom", "16");
      return url.toString();
    }
    case "google": {
      const url = new URL("https://www.google.com/maps/search/");
      url.searchParams.set("api", "1");
      url.searchParams.set("query", `${latitude},${longitude}`);
      return url.toString();
    }
    case "apple": {
      const url = new URL("https://maps.apple.com/");
      url.searchParams.set("ll", `${latitude},${longitude}`);
      url.searchParams.set("z", "16");
      url.searchParams.set("q", locationLabel);
      return url.toString();
    }
    case "amap": {
      const url = new URL("https://uri.amap.com/marker");
      url.searchParams.set("position", `${longitude},${latitude}`);
      url.searchParams.set("name", locationLabel);
      url.searchParams.set("src", "eagle-plugin-mini-map");
      // Treat the plugin's EXIF GPS coordinates as WGS-84; AMap otherwise
      // defaults to GCJ-02.
      // See: https://developer.amap.com/api/uri-api/gettingstarted
      url.searchParams.set("coordinate", "wgs84");
      url.searchParams.set("callnative", "0");
      return url.toString();
    }
    case "baidu": {
      const url = new URL("https://api.map.baidu.com/marker");
      url.searchParams.set("location", `${latitude},${longitude}`);
      url.searchParams.set("title", locationLabel);
      url.searchParams.set("content", locationLabel);
      url.searchParams.set("output", "html");
      // Treat the plugin's EXIF GPS coordinates as WGS-84; Baidu otherwise
      // defaults to BD-09.
      // See: https://lbsyun.baidu.com/faq/api?title=webapi%2Furi%2Fweb
      url.searchParams.set("coord_type", "wgs84");
      url.searchParams.set("src", "webapp.eagle.mini-map");
      return url.toString();
    }
  }
}
