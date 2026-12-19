import fs from 'node:fs';
import { fileURLToPath } from 'node:url';

// Read the router, never add a second hand-maintained list of valid URLs.
export function languageRoutes(source) {
  const routes = {};
  const redirects = {};
  const groups = {};
  for (const match of source.matchAll(/<Route\s+path="([^"]+)"\s+element=\{<(\w+)([\s\S]*?)\/>\}/g)) {
    const [, path, component, props] = match;
    if (path.includes('*')) continue;
    if (component === 'Navigate') {
      const target = props.match(/\bto="([^"]+)"/)?.[1];
      if (target?.startsWith('/') && !target.startsWith('//')) redirects[path] = target;
      continue;
    }
    const lang = props.match(/\blang="([^"]+)"/)?.[1]
      || (component === 'IndexEN' ? 'en' : path.match(/^\/(en|sv|de|es|fr|nl)(?:\/|$)/)?.[1])
      || (/^\/(guide|travel|activities|accommodations)\//.test(path) ? 'en' : 'fi');
    routes[path] = lang;
    if (path.includes(':')) continue;
    const key = component + props.replace(/\blang="[^"]+"/g, '').trim();
    (groups[key] ||= {})[lang] ||= [];
    groups[key][lang].push(path);
  }
  // Generic pages such as MonthlyGuideLevi contain several topics. Never
  // infer a translation pair from a shared component in such a group.
  const pairs = Object.values(groups).filter(group => Object.values(group).every(paths => paths.length === 1))
    .map(group => Object.fromEntries(Object.entries(group).map(([lang, paths]) => [lang, paths[0]])));
  return { routes, redirects, pairs };
}
export function generatedLanguageRoutes() {
  const source = fs.readFileSync(new URL('../src/App.tsx', import.meta.url), 'utf8');
  return '// Generated from App.tsx by scripts/generate-language-routes.mjs. Do not edit by hand.\n'
    + 'export const languageRoutes = ' + JSON.stringify(languageRoutes(source), null, 2) + ' as const;\n';
}
if (process.argv[1] === fileURLToPath(import.meta.url)) {
  fs.writeFileSync(new URL('../src/data/languageRoutes.ts', import.meta.url), generatedLanguageRoutes());
}
