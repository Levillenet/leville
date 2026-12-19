import { languageRoutes } from '@/data/languageRoutes';
import { SITEMAP_ROUTES } from '@/data/sitemapRoutes';
import { streetHubs } from '@/data/street-hubs';
import { properties } from '@/data/properties';
import { getRouteForLanguage, languageConfig, routeConfig, type Language } from '@/translations';

const routes: Record<string, string> = languageRoutes.routes;
const redirects: Record<string, string> = languageRoutes.redirects;
const groups = new Map<string, Partial<Record<Language, string>>>();
for (const entry of SITEMAP_ROUTES) {
  if (!entry.altGroup) continue;
  const group = groups.get(entry.altGroup) ?? {};
  group[entry.lang] = entry.path;
  groups.set(entry.altGroup, group);
}
const byPath = new Map<string, Partial<Record<Language, string>>>();
for (const entry of SITEMAP_ROUTES) {
  if (entry.altGroup) byPath.set(entry.path, groups.get(entry.altGroup)!);
}
const componentPairs = new Map<string, Partial<Record<Language, string>>>();
for (const group of languageRoutes.pairs) {
  for (const path of Object.values(group)) componentPairs.set(path, group);
}
const slugs = new Set(properties.map(property => property.slug));
const aliases: Record<string, string> = {
  '/majoitus': '/majoitukset', '/majoitus-levi': '/majoitukset',
  '/loma-asunto-levi': '/majoitukset', '/huoneisto-levi': '/majoitukset',
  '/vuokra-asunto-levi': '/majoitukset', '/levi-majoitus-keskusta': '/majoitukset',
  '/en/apartment-levi': '/en/accommodations', '/en/ski-in-ski-out-levi': '/en/accommodations',
  '/joulu': '/levi/joulu-lapissa', '/xmas': '/en/levi/christmas-in-lapland',
};

/** Resolve only existing internal pages. A dynamic property URL also needs a real slug. */
export function resolveLanguagePage(path: string): string | null {
  const seen = new Set<string>();
  while (redirects[path]) {
    if (seen.has(path)) return null;
    seen.add(path);
    path = redirects[path];
  }
  if (routes[path]) return path;
  const property = path.match(/^\/(?:majoitukset|en\/accommodations)\/([^/]+)$/);
  return property && slugs.has(property[1]) ? path : null;
}

function pageInLanguage(path: string | undefined, lang: Language): string | null {
  if (!path || path.startsWith('//')) return null;
  const resolved = resolveLanguagePage(path);
  if (!resolved) return null;
  const actualLang = routes[resolved] ?? (resolved.startsWith('/en/') ? 'en' : 'fi');
  return actualLang === lang ? resolved : null;
}

function translatedPage(path: string, lang: Language): string | null {
  const sitemapPair = byPath.get(path)?.[lang];
  const componentPair = componentPairs.get(path)?.[lang];
  const mapped = getRouteForLanguage(path, lang, { stayOnPage: true });
  return pageInLanguage(sitemapPair, lang) || pageInLanguage(componentPair, lang)
    || pageInLanguage(mapped, lang);
}

/** UI-only fallback policy. It must never create hreflang or sitemap entries. */
export function languageSwitchPath(currentPath: string, lang: Language): string {
  const clean = currentPath.length > 1 ? currentPath.replace(/\/+$/, '') : currentPath;
  const path = aliases[clean] ?? resolveLanguagePage(clean) ?? clean;
  const exact = translatedPage(path, lang);
  if (exact) return exact;

  const street = streetHubs.find(hub => path === `/vuokramokit/${hub.slug}`);
  if (street) {
    if (street.propertySlugs.length === 1) {
      const propertyPath = translatedPage(`/majoitukset/${street.propertySlugs[0]}`, lang);
      if (propertyPath) return propertyPath;
    }
    return pageInLanguage(routeConfig.accommodations[lang], lang)!;
  }
  if (/^\/(?:majoitukset|en\/accommodations|en\/apartments|vuokramokit|majoitus)(?:\/|$)/.test(path)) {
    return pageInLanguage(routeConfig.accommodations[lang], lang)!;
  }
  const section = /(?:aktiviteetit|activities|aktiviteter|aktivitaeten|actividades|activites|activiteiten)/.test(path)
    ? routeConfig.activitiesHub
    : /(?:\/matka\/|\/travel\/|\/resa\/|\/reise\/|\/viaje\/|\/voyage\/)/.test(path)
      ? routeConfig.travelHub
      : /(?:\/opas\/|\/guide\/|\/ratgeber\/|\/guia\/|\/gids\/)/.test(path)
        ? routeConfig.levi : null;
  if (section) {
    const sectionPath = pageInLanguage(section[lang], lang);
    if (sectionPath) return sectionPath;
    // Some guide hubs have no translation; the Levi overview does.
    const levi = pageInLanguage(routeConfig.levi[lang], lang);
    if (levi) return levi;
  }
  // SV/DE/ES/FR/NL home pages currently redirect to EN. Resolve that explicitly
  // instead of pretending the English page is translated.
  return resolveLanguagePage(languageConfig[lang].prefix || '/') ?? '/';
}
