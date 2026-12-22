/** Only confirmed apartment/model pairs belong here; never guess from floor area. */
const models: Record<string, { home: "karhupirtti" | "skistar"; unit?: string }> = {
  karhupirtti: { home: "karhupirtti" },
  "skistar-studio-102": { home: "skistar", unit: "102" },
  "skistar-studio-321": { home: "skistar", unit: "28" },
  "skistar-studio-104": { home: "skistar", unit: "28" },
  "skistar-studio-319": { home: "skistar", unit: "28" },
  "skistar-studio-320": { home: "skistar", unit: "28" },
  "skistar-209": { home: "skistar", unit: "43" },
  "skistar-210": { home: "skistar", unit: "43" },
  "skistar-310": { home: "skistar", unit: "310" },
  // Owner confirmed the shared two-bedroom layout for both apartments.
  "skistar-211": { home: "skistar", unit: "53" },
  "skistar-212": { home: "skistar", unit: "53" },
};

export const apartment3dLabels: Record<string, string> = {
  fi: "Katso pohjaratkaisu 3D:nä",
  en: "View the layout in 3D",
  de: "Grundriss in 3D ansehen",
  fr: "Voir le plan en 3D",
  es: "Ver la distribución en 3D",
  nl: "Bekijk de indeling in 3D",
  sv: "Visa planlösningen i 3D",
};

export function apartment3dHref(slug: string, language: string): string | null {
  const model = Object.prototype.hasOwnProperty.call(models, slug) ? models[slug] : undefined;
  if (!model) return null;
  const params = new URLSearchParams({ home: model.home });
  if (model.unit) params.set("unit", model.unit);
  params.set("lang", language === "fi" ? "fi" : "en");
  return `/3d?${params}`;
}

export function apartment3dSelection(params: URLSearchParams) {
  const home = params.get("home") === "skistar" ? "skistar" : "karhupirtti";
  const requested = params.get("unit") === "210" ? "43" : params.get("unit");
  const unit = home === "skistar" && ["102", "28", "210", "310", "43", "53"].includes(requested ?? "") ? requested : null;
  return { home, unit, language: params.get("lang") === "en" ? "en" : "fi" } as const;
}

/** Run selection inside the supplied isolated document, never access its DOM from the parent. */
export function apartment3dDocument(html: string, params: URLSearchParams): string {
  html = html.replace(/209 \/ 309/g, "209 / 210")
    .replace(/321 · Studio/g, "104 / 319 / 320 / 321 · Studio");
  const { home, unit, language } = apartment3dSelection(params);
  if (unit) {
    html = html.replace(
      "frame.srcdoc=homes[language][key];",
      `frame.srcdoc=key==='skistar'?homes[language][key].replace('ch=location.hash.slice(1)', 'ch=${JSON.stringify(unit)}'):homes[language][key];`,
    );
  }
  return html.replace(
    "fromHash();\n</script>",
    `Object.values(homes).forEach(version=>{version.skistar=version.skistar.replace(/<option value="210">[^<]*<\\/option>/g,'')});frame.dataset.home=${JSON.stringify(home)};document.getElementById(${JSON.stringify(language)}).click();\n</script>`,
  );
}