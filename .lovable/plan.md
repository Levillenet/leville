# Uusi Ajankohtaista-blogikirjoitus (suomi ja englanti)

Lisätään uusi ajankohtainen blogikirjoitus suomen- ja englanninkieliselle Ajankohtaista-sivulle (`/ajankohtaista` ja `/en/news`). Kirjoitus nousee samalla automaattisesti uusimmaksi uutisnostoksi sekä suomen- että englanninkieliselle etusivulle.

## Kirjoituksen sisältö

- **Päiväys:** 28.12.2026 (FI) / Dec 28, 2026 (EN)
- **Pääviestit molemmilla kielillä:**
  - Talvikausi Levillä on täysillä käynnissä.
  - Varauskalenterit on avattu nyt myös joulukuulle 2027 ja tammikuulle 2028.
  - Varauksia tulee jo mukavasti tulevalle talvelle.
  - Osa kohteista alkaa olla joulukuun osalta myyty loppuun jo vuoden päähän, joten halutut päivät ja kohteet kannattaa varata ajoissa.
- **Sävy ja linja:** Sama lämmin, paikallinen tyyli kuin aiemmissa Ajankohtaista-kirjoituksissa. Hinnoittelun osalta pysytään hintaneutraalina (ei parhaan hinnan takuulupauksia).
- **Nostolaatikko ja varauspainike:** Selkeä tiivistetty nosto kirjoituksen lopussa sekä suora linkki varaussivulle nykyisen sivurakenteen mukaisesti.

## Muut pienet parannukset

- Päivitetään Ajankohtaista-sivun suomen- ja englanninkieliset hakukonekuvaukset vastaamaan uutta talvikauden ja joulukuun 2027 / tammikuun 2028 varaustilannetta.
- Korjataan Ajankohtaista-sivun tekstikappaleiden rivinvaihto niin, että usean kappaleen blogikirjoitukset näkyvät selkeinä kappaleina yhden pitkän pötkön sijaan.

## Tekniset yksityiskohdat

- Lisätään uusi uutisalkio ensimmäiseksi taulukkoon `ajankohtaista.items` tiedostoissa `src/translations/fi.ts` ja `src/translations/en.ts` (muita kieliversioita ei muuteta).
- Päivitetään `ajankohtaista.meta.description` ja `ajankohtaista.meta.keywords` tiedostoissa `src/translations/fi.ts` ja `src/translations/en.ts`.
- Lisätään `whitespace-pre-line` kappale-elementtiin tiedostossa `src/pages/Ajankohtaista.tsx`, jotta `\n\n`-kappalejaot renderöityvät oikein.
- `NewsHighlight`-komponentti (`src/components/NewsHighlight.tsx`) näyttää automaattisesti `ajankohtaista.items[0]`-alkion sekä FI- että EN-etusivulla ilman uusia reittejä tai sivukarttamuutoksia.
- Tarkistetaan käännös ja näkyvyys selaimessa (`/ajankohtaista`, `/en/news`, `/` ja `/en`).