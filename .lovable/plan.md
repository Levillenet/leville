# Skistar-huoneiston 3D-testisivu

## Tavoite
Avaa toimitettu Skistar Levi 53 m² -huoneiston katseluohjelma osoitteessa `/3d`. Säilytä toimitetun katselusivun ulkoasu ja toiminnot, älä rakenna mallia uudelleen.

## Todettu lähtötilanne
- `/3d` ohjaa nyt osoitteeseen `/levi/3d-kartta`.
- Toimitettu HTML sisältää Three.js-katseluohjelman, pakatun sisäisen mallin ja maisemakuvan. Se on noin 10 Mt.
- Erillinen GLB on noin 18 Mt ja sisältää kuvat ilman ulkoisia tiedostoviittauksia.
- Katseluohjelmassa on yleiskuva, pohjanäkymä, huonekohtaiset näkymät, seinien korkeuden vaihto, zoomaus ja näkymän palautus.

## Toteutus
1. Korvaa vain `/3d`-osoitteen nykyinen uudelleenohjaus erillisellä testisivulla. Nykyiset Levin karttasivut ja `public/levi-3d/` säilyvät ennallaan.
2. Tallenna toimitettu katselu-HTML ja GLB Lovable Assets -tiedostoiksi. Käytä katselussa HTML:n omaa sisäistä mallia; erillistä GLB:tä ei ladata lisäksi eikä alkuperäisen katseluohjelman mallia vaihdeta huomaamatta.
3. Näytä katseluohjelma koko näytön kokoisessa eristetyssä kehyksessä ilman sivuston otsikkoa, varauspalkkia tai muita mallin päälle tulevia osia. Säilytä toimitetut tekstit ja ohjaimet.
4. Lisää testisivulle hakukoneiden indeksoinnin esto. Älä lisää sivua valikoihin, sivukarttaan tai kieliversiolinkkeihin. Testisivu on suoran osoitteen kautta saavutettava, ei salasanasuojattu.
5. Näytä latauksen tai tiedoston hakemisen epäonnistuminen ymmärrettävästi. Lataa raskas katseluohjelma vain `/3d`-sivulla, ei muiden sivujen aloituspaketissa.

## Tarkistus
- Avaa `/3d` puhelinleveydellä (390 px) ja tietokoneleveydellä (1280 px) ja varmista, että oikea huoneisto näkyy, ei pelkkä tyhjä piirtoalue.
- Kokeile yleiskuvaa, pohjaa, huoneen valintaa, seinien vaihtoa, zoomauspainikkeita ja näkymän palautusta.
- Tarkista latausvirheet, selaimen virheet sekä ohjainten näkyvyys.
- Varmista, että nykyinen `/levi/3d-kartta` pysyy käytettävissä ja muutoksen tyyppitarkistus onnistuu.
- Todellinen puhelimen kosketustuntuma ja sujuvuus varmistetaan vielä laitteella.

## Tekniset tiedot
- Oma laiskasti ladattava React-sivu nykyisen reitittimen sisällä.
- HTML haetaan CDN-tiedoston osoitteesta ja näytetään iframe-kehyksen `srcDoc`-sisältönä, jotta katselu ei riipu CDN:n HTML-sisällön näyttötavasta.
- Kehys sallii katseluohjelman skriptit mutta ei pääsyä sivuston kirjautumistietoihin tai ylätason sivuun. Malli ja maisemakuva ovat sisäisiä, joten ulkoista mallipalvelua ei tarvita.
- Päivitä reittimuutoksen edellyttämä generoitu kielireittitieto olemassa olevan projektikäytännön mukaan; testisivusta ei muodosteta käännösparia.

## Julkaisu
Hyväksynnän jälkeen toteutus ja tarkistus esikatselussa. Julkaisun jälkeen testisivu on osoitteessa `https://leville.net/3d`.
