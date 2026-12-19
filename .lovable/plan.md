# Kielenvaihdon korjaus kaikilla sivuilla

## Mitä löytyi

Kävin läpi sivuston kaikki 419 julkista osoitetta ja kokeilin jokaiselta kielenvaihdon jokaiseen kieleen. Vika ei koske vain Skimbaajankujan sivua.

1. **Mitään ei tapahdu.** Sivulla `/vuokramokit/skimbaajankuja-levi` englannin valinta ei tee mitään, koska sivusta on vain suomenkielinen versio ja kielivalitsin jää silloin samalle sivulle. Sama koskee 37 suomenkielistä sivua englantiin vaihdettaessa (mm. kaikki seitsemän katusivua, `/mokit-levilla`, `/glacier`, `/skistar`, `/evasteet`, `/joulu`, useita oppaita) ja noin 80–90 sivua muihin kieliin vaihdettaessa.
2. **Käännös on olemassa, mutta valitsin ei löydä sitä.** 148 tapauksessa sivulla on oikea käännös, mutta kielenvaihto ei vie sinne. Esimerkiksi `/mokit-levilla` → pitäisi avata `/en/log-cabins-levi`, `/glacier` → `/en/glacier`, `/opas/world-cup-levi` → `/guide/levi-world-cup`.
3. **Vaihto vie rikkinäiseen osoitteeseen.** Englannista suomeen vaihdettaessa 32 sivulla osoitteeksi muodostuu virheellinen `//glacier`-tyyppinen osoite, ja ruotsin, saksan, ranskan ja espanjan sivuilta englantiin 17 sivulla osoite, jota ei ole (esim. `/en/guide/arstilder-i-levi`). Tuloksena on ”sivua ei löydy”.

## Korjaus

1. **Yksi käännösparien lähde.** Kielivalitsin alkaa käyttää samaa käännösparitietoa, jonka sivukartta ja hakukoneille annettavat kieliversiolinkit jo tuntevat. Näin jokainen sivu, jolla on käännös, vie varmasti oikeaan kieliversioon, eikä paritietoa tarvitse ylläpitää kahdessa paikassa.
2. **Kun käännöstä ei ole, viedään lähimmälle vastaavalle sivulle – ei koskaan tyhjään.**
   - Katusivut (`/vuokramokit/…`): yhden kohteen sivulta suoraan kohteen omalle sivulle valitulla kielellä (Skimbaajankuja → Karhupirtin englanninkielinen sivu), usean kohteen sivulta majoituslistaukseen.
   - Oppaat, aktiviteetit ja matkustussivut: saman osion pääsivulle valitulla kielellä.
   - Muut: valitun kielen etusivulle.
3. **Rikkinäiset osoitteet pois.** Kielivalitsin ei enää koskaan muodosta osoitetta, jota sivustolla ei ole; jokainen kohde tarkistetaan olemassa olevia sivuja vasten ennen siirtymistä.
4. **Automaattinen tarkistus.** Lisään testin, joka käy läpi kaikki sivut ja kaikki seitsemän kieltä ja epäonnistuu, jos jokin vaihto jää paikalleen, vie olemattomalle sivulle tai ohittaa olemassa olevan käännöksen. Uusi sivu ilman kielimääritystä jää näin kiinni ennen julkaisua.
5. **Tarkistus selaimessa.** Kokeilen vaihdon Skimbaajankujan sivulla sekä otoksella muita sivutyyppejä (etusivu, majoituslistaus, kohdesivu, opas, katusivu, Glacier-sivu) puhelimella ja tietokoneella, molempiin suuntiin.

## Mikä ei muutu

Sivujen sisältö, osoitteet, sivukartta ja hakukoneille annettavat kieliversiolinkit pysyvät ennallaan. Hakukoneille ei luoda uusia kieliversiolinkkejä sivuille, joilla käännöstä ei ole.

## Tekniset tiedot

- Syy: `getRouteForLanguage` (`src/translations/index.ts`) tuntee vain `routeConfig`-taulun parit; muilla sivuilla se palauttaa `stayOnPage`-tilassa nykyisen polun (ei siirtymää) tai vaihtaa pelkän kielietuliitteen. Suomen etuliite on tyhjä, joten `/en/glacier` → `"" + "/glacier"` käsitellään väärin ja tulos on `//glacier`.
- `src/data/sitemapRoutes.ts` sisältää `altGroup`-kentän, joka yhdistää saman sivun kieliversiot; siitä rakennetaan haku polku → kieli → polku ja käytetään ennen `routeConfig`-hakua. Dynaamiset kohdesivut (`/majoitukset/:slug` ↔ `/en/accommodations/:slug`) säilyvät nykyisellä etuliitevaihdolla.
- Varasiirtymät uuteen puhtaaseen funktioon (esim. `src/lib/languageSwitch.ts`): katusivut `street-hubs.ts`:n `propertySlugs`-tiedosta, muut osiokohtaisesta taulusta. `LanguageSelector.tsx` käyttää sitä; `HreflangTags` jatkaa nykyisellä, tiukalla logiikalla.
- Olemassaolon tarkistus tehdään testissä `App.tsx`:n reittejä vasten (`scripts/languageSwitch.test.ts`), ei ajon aikana, jotta aloituspaketti ei kasva. Sivukarttadataa ei tuoda aloituspakettiin sellaisenaan, jos se kasvattaa sitä merkittävästi; tällöin paritaulu ladataan vasta valikkoa avattaessa.
- AGENTS.md: yksi sääntö siitä, että kielivalitsimen kohteet tulevat `altGroup`-pareista ja varasiirtymäfunktiosta.

## Valinnaiset ideat

- Englanninkieliset versiot seitsemästä katusivusta (nyt vain suomeksi), jolloin vaihto pysyisi täsmälleen samalla sivulla.
- Kielivalikossa voisi himmentää kielet, joilla kyseistä sivua ei ole, ja näyttää, mihin valinta vie.
