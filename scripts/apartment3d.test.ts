import { test, expect } from "bun:test";
import { apartment3dHref, apartment3dSelection, apartment3dDocument } from "../src/lib/apartment3d";

for (const [slug, home, unit] of [
  ["karhupirtti", "karhupirtti", null],
  ["glacier-a4", "glacier", "a4"],
  ["glacier-a5-penthouse", "glacier", "a5"],
  ["glacier-a6", "glacier", "a6"],
  ["glacier-b3-penthouse", "glacier", "b3"],
  ["glacier-b4-penthouse", "glacier", "b4"],
  ["levi-platinum-a2", "platinum", null],
  ["karhunvartija-3", "karhunvartija3", null],
  ["skistar-studio-102", "skistar", "102"],
  ["skistar-studio-321", "skistar", "28"],
  ["skistar-studio-104", "skistar", "28"],
  ["skistar-studio-319", "skistar", "28"],
  ["skistar-studio-320", "skistar", "28"],
  ["skistar-209", "skistar", "43"],
  ["skistar-210", "skistar", "43"],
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
  for (const slug of ["skistar-309", "glacier-a1", "toString"]) {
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
test("Glacier has its own A4/A5 selection and legacy A5 links remain valid", () => {
  expect(apartment3dSelection(new URLSearchParams("home=glacier&unit=a4&lang=fi"))).toEqual({ home: "glacier", unit: "a4", language: "fi" });
  expect(apartment3dSelection(new URLSearchParams("home=glacier&unit=a5&lang=en"))).toEqual({ home: "glacier", unit: "a5", language: "en" });
  expect(apartment3dSelection(new URLSearchParams("home=glaciera5"))).toEqual({ home: "glacier", unit: "a5", language: "fi" });
  expect(apartment3dSelection(new URLSearchParams("home=glacier&unit=53"))).toEqual({ home: "glacier", unit: null, language: "fi" });
  expect(apartment3dSelection(new URLSearchParams("home=glacier&unit=a6&lang=en"))).toEqual({ home: "glacier", unit: "a6", language: "en" });
  expect(apartment3dSelection(new URLSearchParams("home=glacier&unit=b3"))).toEqual({ home: "glacier", unit: "b3", language: "fi" });
  expect(apartment3dSelection(new URLSearchParams("home=glacier&unit=b4"))).toEqual({ home: "glacier", unit: "b4", language: "fi" });
  expect(apartment3dSelection(new URLSearchParams("home=platinum&lang=en"))).toEqual({ home: "platinum", unit: null, language: "en" });
});
test("selection bootstraps within the isolated viewer and preserves other model data", () => {
  const html = 'MODEL_DATA;frame.srcdoc=homes[language][modelKey];fromHash();\n</script>';
  const result = apartment3dDocument(html, new URLSearchParams("home=skistar&unit=210&lang=en"));
  expect(result).toContain('ch="43"');
  expect(result).toContain('frame.dataset.home="skistar";document.getElementById("en").click();');
  expect(result).toStartWith("MODEL_DATA;");
  expect(apartment3dDocument(html, new URLSearchParams("unit=<script>"))).not.toContain("<script>");
});
test("Glacier direct links bootstrap the selected model inside the isolated viewer", () => {
  const html = 'const homes={fi:{skistar:"SKI"},en:{skistar:"SKI"}};frame.srcdoc=homes[language][modelKey];fromHash();\n</script>';
  const result = apartment3dDocument(html, new URLSearchParams("home=glacier&unit=a5&lang=en"));
  expect(result).toContain('frame.dataset.unit="a5";frame.dataset.home="glacier";document.getElementById("en").click();');
  expect(result).toContain('frame.srcdoc=homes[language][modelKey];');
});
test("Platinum direct links bootstrap the isolated Platinum model", () => {
  const html = 'const homes={fi:{platinum:"PLAT"},en:{platinum:"PLAT"}};frame.srcdoc=homes[language][modelKey];fromHash();\n</script>';
  const result = apartment3dDocument(html, new URLSearchParams("home=platinum&lang=en"));
  expect(result).toContain('frame.dataset.home="platinum";document.getElementById("en").click();');
});
test("confirmed model labels exclude 309 and identify the shared apartments", () => {
  const result = apartment3dDocument('209 / 309 · 43,5 m²;321 · Studio 28,5 m²;fromHash();\n</script>', new URLSearchParams());
  expect(result).not.toContain('309');
  expect(result).toContain('209 / 210');
  expect(result).toContain('104 / 319 / 320 / 321');
  expect(result).toContain('value="210"');
});
test("viewer initialization removes the duplicate 210 choice but preserves the 310 extra-bed choice", () => {
  const options = '<option value="210">210</option><option value="310">310</option>';
  const html = `<script>const homes={fi:{skistar:${JSON.stringify(options)}},en:{skistar:${JSON.stringify(options)}}};const frame={dataset:{}};const document={getElementById:()=>({click(){}})};fromHash();\n</script>`;
  const result = apartment3dDocument(html, new URLSearchParams());
  const js = result.slice('<script>'.length, -'</script>'.length);
  const choices = new Function(`${js};return homes.fi.skistar`)();
  expect(choices).not.toContain('value="210"');
  expect(choices).toContain('value="310"');
});
test("apartment3dTrackPath normalizes known model params and drops unknown ones", async () => {
  const { apartment3dTrackPath } = await import("../src/lib/apartment3d");
  expect(apartment3dTrackPath("")).toBe("/3d");
  expect(apartment3dTrackPath("?lang=en")).toBe("/3d?lang=en");
  expect(apartment3dTrackPath("?home=glacier&unit=a5&lang=fi&fbclid=123")).toBe("/3d?home=glacier&unit=a5&lang=fi");
  expect(apartment3dTrackPath("?home=skistar&unit=210&lang=en")).toBe("/3d?home=skistar&unit=43&lang=en");
  expect(apartment3dTrackPath("?home=glacier&unit=b4&lang=en&fbclid=123")).toBe("/3d?home=glacier&unit=b4&lang=en");
  expect(apartment3dTrackPath("?home=platinum&lang=en")).toBe("/3d?home=platinum&lang=en");
});