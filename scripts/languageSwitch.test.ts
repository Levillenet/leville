import { describe, expect, it } from 'bun:test';
import fs from 'node:fs';
import { languageSwitchPath, resolveLanguagePage } from '../src/lib/languageSwitch';
import { languageRoutes } from '../src/data/languageRoutes';
import { SITEMAP_ROUTES } from '../src/data/sitemapRoutes';
import { streetHubs } from '../src/data/street-hubs';
import { properties } from '../src/data/properties';
import { languageConfig, detectLanguageFromPath, getRouteForLanguage } from '../src/translations';
import { generatedLanguageRoutes } from './generate-language-routes.mjs';

const langs = Object.keys(languageConfig) as (keyof typeof languageConfig)[];
const paths = new Set([
  ...Object.keys(languageRoutes.routes).filter(p => !p.includes(':')),
  ...Object.keys(languageRoutes.redirects).filter(p => !p.includes(':')),
  ...SITEMAP_ROUTES.map(r => r.path),
  ...streetHubs.map(h => `/vuokramokit/${h.slug}`),
  ...properties.flatMap(p => [`/majoitukset/${p.slug}`, `/en/accommodations/${p.slug}`]),
]);

describe('Language switch destinations', () => {
  it('router manifest stays current when a route is added or changed', () => {
    expect(fs.readFileSync(new URL('../src/data/languageRoutes.ts', import.meta.url), 'utf8')).toBe(generatedLanguageRoutes());
    expect(Object.keys(languageRoutes.routes).length).toBeGreaterThan(400);
  });
  it('every page and every language resolves to an existing page, never // or a phantom slug', () => {
    let checked = 0;
    for (const path of paths) for (const lang of langs) {
      const target = languageSwitchPath(path, lang);
      expect(target.startsWith('//'), `${path} -> ${lang}: ${target}`).toBe(false);
      expect(resolveLanguagePage(target), `${path} -> ${lang}: ${target}`).toBe(target);
      // Existing content in the chosen language, or the EN home fallback only.
      const actual = (languageRoutes.routes as Record<string, string>)[target] ?? detectLanguageFromPath(target);
      expect(actual === lang || target === '/en', `${path} -> ${lang}: ${target} (${actual})`).toBe(true);
      if (detectLanguageFromPath(path) !== lang && path !== '/en') {
        expect(target, `${path} -> ${lang} must not silently stay`).not.toBe(path);
      }
      checked++;
    }
    console.log(`Verified ${paths.size} pages, ${checked} language choices`);
  });
  it('every existing sitemap translation is chosen instead of a fallback', () => {
    let checked = 0;
    for (const entry of SITEMAP_ROUTES) {
      if (!entry.altGroup) continue;
      for (const other of SITEMAP_ROUTES) {
        if (other.altGroup !== entry.altGroup || other.lang === entry.lang) continue;
        expect(languageSwitchPath(entry.path, other.lang), `${entry.path} -> ${other.lang}`).toBe(resolveLanguagePage(other.path));
        checked++;
      }
    }
    console.log(`Verified ${checked} existing translation pairs`);
  });
  it('Skimbaajankuja takes English visitors to Bear Lodge, multiple properties to the listing', () => {
    expect(languageSwitchPath('/vuokramokit/skimbaajankuja-levi', 'en')).toBe('/en/accommodations/karhupirtti');
    expect(languageSwitchPath('/vuokramokit/hiihtajankuja-levi', 'en')).toBe('/en/accommodations');
    expect(languageSwitchPath('/vuokramokit/skimbaajankuja-levi', 'sv')).toBe('/sv/boende');
  });
  it('cabins, buildings and cookies switch to their real FI/EN equivalents', () => {
    for (const [fi, en] of [['/mokit-levilla', '/en/log-cabins-levi'], ['/glacier', '/en/glacier'], ['/skistar', '/en/skistar'], ['/evasteet', '/en/cookies']]) {
      expect(languageSwitchPath(fi, 'en')).toBe(en);
      expect(languageSwitchPath(en, 'fi')).toBe(fi);
    }
  });
  it('real property slugs survive FI/EN switches; unsupported languages go to accommodation listings', () => {
    for (const property of properties) {
      expect(languageSwitchPath(`/majoitukset/${property.slug}`, 'en')).toBe(`/en/accommodations/${property.slug}`);
      expect(languageSwitchPath(`/en/accommodations/${property.slug}`, 'fi')).toBe(`/majoitukset/${property.slug}`);
      expect(languageSwitchPath(`/en/accommodations/${property.slug}`, 'sv')).toBe('/sv/boende');
    }
    expect(resolveLanguagePage('/en/accommodations/nonexistent-property')).toBeNull();
  });
  it('aliases and redirects use canonical translations, including a trailing slash', () => {
    expect(languageSwitchPath('/majoitus-levi', 'en')).toBe('/en/accommodations');
    expect(languageSwitchPath('/joulu', 'en')).toBe('/en/levi/christmas-in-lapland');
    expect(languageSwitchPath('/en/glacier/', 'fi')).toBe('/glacier');
    expect(languageSwitchPath('/en/accommodation', 'fi')).toBe('/majoitukset');
  });
  it('unknown content falls back without changing SEO helper behavior', () => {
    expect(languageSwitchPath('/unknown-page', 'en')).toBe('/en');
    expect(languageSwitchPath('/unknown-page', 'fi')).toBe('/');
    expect(getRouteForLanguage('/vuokramokit/skimbaajankuja-levi', 'en', { stayOnPage: true })).toBe('/vuokramokit/skimbaajankuja-levi');
  });
});
