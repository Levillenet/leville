# Kuluvan vuoden korostus lumiraportin graafissa

## Tavoite
Kuluvan vuoden lumensyvyys erottuu selvästi aiempien vuosien käyristä sekä englanninkielisellä Snowreport-sivulla että suomenkielisellä lumitilannesivulla.

## Nykyinen toteutus
- Molemmat sivut käyttävät samaa `SnowDepthChart`-graafia. Samaa graafia käytetään myös sääoppaassa.
- Ensimmäinen palautettu vuosi saa nyt hieman paksumman viivan ja suuremmat pisteet. Korostus perustuu listan järjestykseen, ei siihen, onko kyseessä kuluva vuosi.
- Vuosien selitteissä ei ole kuluvan vuoden merkintää.

## Muutokset
1. Tunnistetaan kuluva kalenterivuosi päivämäärästä automaattisesti, ei kovakoodatulla vuosiluvulla.
2. Näytetään kuluvan vuoden käyrä selvästi paksumpana ja vahvempana. Aiempien vuosien käyrät jäävät ohuemmiksi ja hillitymmiksi.
3. Piirretään kuluvan vuoden käyrä muiden päälle ja korostetaan sen mittauspisteitä.
4. Lisätään selitteeseen ja pisteen tietoihin merkintä **2026 – kuluva vuosi** / **2026 – current year**, vuosiluku automaattisesti päivittyen.
5. Jos valitulta aikaväliltä ei ole kuluvan vuoden havaintoja, vanhaa vuotta ei korosteta kuluvana vuonna eikä puuttuvia havaintoja täydennetä.

## Rajaus
Vain graafin esitystapaa ja korostettavan vuoden tunnistusta muutetaan. Päivämäärävalinnat, pikavalinnat, mittausarvot ja tiedonhaku säilyvät ennallaan. Muutos näkyy kaikissa samaa graafia käyttävissä näkymissä.

## Tekniset yksityiskohdat ja tarkistus
- Muutoksen pääkohde on `src/components/SnowDepthChart.tsx`.
- Korostus vertaa sarjan vuosilukua nykyiseen vuosilukuun, ei sarjan indeksiin. Sarjojen alkuperäiset värit säilytetään lajittelusta riippumatta.
- Testataan vuoden tunnistus myös vuodenvaihteessa ja tilanteessa, jossa nykyistä vuotta ei ole aineistossa.
- Tarkistetaan englannin- ja suomenkielinen graafi tietokoneella ja puhelimella: viivan erottuvuus, selite ja pisteen tiedot.
