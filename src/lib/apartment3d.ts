/** Only confirmed apartment/model pairs belong here; never guess from floor area. */
const models: Record<string, { home: "karhupirtti" | "skistar" | "karhunvartija3" | "glacier" | "platinum"; unit?: string }> = {
  karhupirtti: { home: "karhupirtti" },
  "glacier-a4": { home: "glacier", unit: "a4" },
  "glacier-a5-penthouse": { home: "glacier", unit: "a5" },
  "glacier-a6": { home: "glacier", unit: "a6" },
  "glacier-b3-penthouse": { home: "glacier", unit: "b3" },
  "glacier-b4-penthouse": { home: "glacier", unit: "b4" },
  "levi-platinum-a2": { home: "platinum" },
  "karhunvartija-3": { home: "karhunvartija3" },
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

export const apartment3dCard: Record<string, { title: string; text: string; action: string }> = {
  fi: { title: "3D-esittely pohjaratkaisusta", text: "Kierrä huoneistoa 3D-mallissa ja katso, miten huoneet ja vuoteet sijoittuvat. Malli on tarkoitettu vain pohjaratkaisun ymmärtämiseen.", action: "Avaa 3D-esittely" },
  en: { title: "3D tour of the layout", text: "Explore the apartment in a 3D model and see how the rooms and beds are arranged. The model is intended only to help you understand the layout.", action: "Open the 3D tour" },
  de: { title: "3D-Ansicht des Grundrisses", text: "Erkunden Sie die Wohnung im 3D-Modell und sehen Sie, wie Zimmer und Betten angeordnet sind. Das Modell dient nur zum Verständnis des Grundrisses.", action: "3D-Ansicht öffnen" },
  fr: { title: "Visite 3D du plan", text: "Explorez l'appartement en 3D et voyez comment les pièces et les lits sont disposés. Le modèle sert uniquement à comprendre le plan.", action: "Ouvrir la visite 3D" },
  es: { title: "Vista 3D de la distribución", text: "Explora el apartamento en un modelo 3D y mira cómo se distribuyen las habitaciones y las camas. El modelo solo sirve para entender la distribución.", action: "Abrir la vista 3D" },
  nl: { title: "3D-weergave van de indeling", text: "Bekijk het appartement in een 3D-model en zie hoe de kamers en bedden zijn ingedeeld. Het model is alleen bedoeld om de indeling te begrijpen.", action: "3D-weergave openen" },
  sv: { title: "3D-visning av planlösningen", text: "Utforska lägenheten i en 3D-modell och se hur rum och sängar är placerade. Modellen är endast avsedd för att förstå planlösningen.", action: "Öppna 3D-visningen" },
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
  const requestedHome = params.get("home");
  const home = requestedHome === "glacier" || requestedHome === "glaciera4" || requestedHome === "glaciera5" ? "glacier" : requestedHome === "skistar" ? "skistar" : requestedHome === "karhunvartija3" ? "karhunvartija3" : requestedHome === "platinum" ? "platinum" : "karhupirtti";
  const requested = params.get("unit") === "210" ? "43" : params.get("unit");
  const legacyGlacierUnit = requestedHome === "glaciera5" ? "a5" : requestedHome === "glaciera4" ? "a4" : null;
  const unit = home === "skistar" && ["102", "28", "210", "310", "43", "53"].includes(requested ?? "") ? requested : home === "glacier" ? (["a4", "a5", "a6", "b3", "b4"].includes(requested ?? "") ? requested : legacyGlacierUnit) : null;
  return { home, unit, language: params.get("lang") === "en" ? "en" : "fi" } as const;
}

/** Normalized path for analytics so only known model/unit/lang parameters are recorded. */
export function apartment3dTrackPath(search: string): string {
  const raw = new URLSearchParams(search);
  const { home, unit, language } = apartment3dSelection(raw);
  const params = new URLSearchParams();
  if (raw.has("home")) {
    params.set("home", home);
    if (unit) params.set("unit", unit);
  }
  if (language === "en" || raw.has("lang")) params.set("lang", language);
  const qs = params.toString();
  return qs ? `/3d?${qs}` : "/3d";
}

/** Run selection inside the supplied isolated document, never access its DOM from the parent. */
export function apartment3dDocument(html: string, params: URLSearchParams): string {
  html = html.replace(/209 \/ 309/g, "209 / 210")
    .replace(/321 · Studio/g, "104 / 319 / 320 / 321 · Studio");
  const { home, unit, language } = apartment3dSelection(params);
  if (unit && home === "skistar") {
    html = html.replace(
      "frame.srcdoc=homes[language][modelKey];",
      `frame.srcdoc=key==='skistar'?homes[language][modelKey].replace('ch=location.hash.slice(1)', 'ch=${JSON.stringify(unit)}'):homes[language][modelKey];`,
    );
  }
  return html.replace(
    "fromHash();\n</script>",
    `Object.values(homes).forEach(version=>{version.skistar=version.skistar.replace(/<option value="210">[^<]*<\\/option>/g,'')});${home === "glacier" ? `frame.dataset.unit=${JSON.stringify(unit ?? "a4")};` : ""}frame.dataset.home=${JSON.stringify(home)};document.getElementById(${JSON.stringify(language)}).click();\n</script>`,
  );
}