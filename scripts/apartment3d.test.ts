import { test, expect } from "bun:test";
import { apartment3dHref, apartment3dSelection, apartment3dDocument } from "../src/lib/apartment3d";

for (const [slug, home, unit] of [
  ["karhupirtti", "karhupirtti", null],
  ["skistar-studio-102", "skistar", "102"],
  ["skistar-studio-321", "skistar", "28"],
  ["skistar-209", "skistar", "43"],
  ["skistar-210", "skistar", "210"],
  ["skistar-310", "skistar", "310"],
  ["skistar-211", "skistar", "53"],
  ["skistar-212", "skistar", "53"],
] as const) {
  test(`${slug} opens its own model in the page language`, () => {
    for (const lang of ["fi", "en", "de"]) {
      const href = apartment3dHref(slug, lang)!;
      expect(apartment3dSelection(new URL(href, "https://leville.net").searchParams)).toEqual({ home, unit, language: lang === "fi" ? "fi" : "en" });
    }
  });
}
test("unconfirmed and absent models never link to another apartment", () => {
  for (const slug of ["skistar-studio-104", "skistar-studio-319", "skistar-studio-320", "glacier-a1", "toString"]) {
    expect(apartment3dHref(slug, "fi")).toBeNull();
  }
});
test("missing or invalid parameters use safe defaults", () => {
  for (const query of ["", "home=unknown&unit=210&lang=unknown", "home=karhupirtti&unit=53"]) {
    expect(apartment3dSelection(new URLSearchParams(query))).toEqual({ home: "karhupirtti", unit: null, language: "fi" });
  }
  expect(apartment3dSelection(new URLSearchParams("home=skistar&unit=<script>&lang=en"))).toEqual({ home: "skistar", unit: null, language: "en" });
});
test("the supplied two-bedroom model remains directly selectable without guessing a property pair", () => {
  expect(apartment3dSelection(new URLSearchParams("home=skistar&unit=53&lang=en"))).toEqual({ home: "skistar", unit: "53", language: "en" });
});
test("selection bootstraps within the isolated viewer and preserves other model data", () => {
  const html = 'MODEL_DATA;frame.srcdoc=homes[language][key];fromHash();\n</script>';
  const result = apartment3dDocument(html, new URLSearchParams("home=skistar&unit=210&lang=en"));
  expect(result).toContain('ch="210"');
  expect(result).toContain('frame.dataset.home="skistar";document.getElementById("en").click();');
  expect(result).toStartWith("MODEL_DATA;");
  expect(apartment3dDocument(html, new URLSearchParams("unit=<script>"))).not.toContain("<script>");
});