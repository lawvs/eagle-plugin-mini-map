import { describe, expect, it } from "vitest";
import { buildExternalMapUrl } from "./external-map";

describe("buildExternalMapUrl", () => {
  it.each([
    [
      "openstreetmap",
      "https://www.openstreetmap.org/?mlat=-33.8688&mlon=151.2093&zoom=16",
    ],
    [
      "google",
      "https://www.google.com/maps/search/?api=1&query=-33.8688%2C151.2093",
    ],
    ["apple", "https://maps.apple.com/?ll=-33.8688%2C151.2093&z=16&q=Location"],
    [
      "amap",
      "https://uri.amap.com/marker?position=151.2093%2C-33.8688&name=Location&src=eagle-plugin-mini-map&coordinate=wgs84&callnative=0",
    ],
    [
      "baidu",
      "https://api.map.baidu.com/marker?location=-33.8688%2C151.2093&title=Location&content=Location&output=html&coord_type=wgs84&src=webapp.eagle.mini-map",
    ],
  ] as const)(
    "builds the %s URL from WGS-84 coordinates",
    (provider, expected) => {
      expect(
        buildExternalMapUrl(
          provider,
          { latitude: -33.8688, longitude: 151.2093 },
          "Location",
        ),
      ).toBe(expected);
    },
  );
});
