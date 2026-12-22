# Kohdesivuilta suoraan oikeaan 3D-esittelyyn

## Tavoite
Lisätään 3D-esittelylinkki kohdesivun tilatietojen yhteyteen, ei kuvagallerian yhteyteen. Linkki avaa oikean kohteen ja Skistarin tapauksessa oikean mallivalinnan uuteen välilehteen.

## Varmistettu nykytila
- Kohdesivulla on tilatiedot sisältävä osio, jonka yhteyteen linkki voidaan sijoittaa.
- `/3d` tukee tällä hetkellä `lang=en`-valintaa, mutta sivu ei välitä osoitteen kohdevalintaa eristetylle katselulle.
- Katselu sisältää Karhupirtin ja Skistarin. Skistarin valinnat ovat 102, 321, 210, 310, 209/309 ja 53 m²:n kolmio.
- Kohdetiedoissa on myös huoneistoja, joiden numeroa katselu ei sisällä. Niille ei lisätä linkkiä toisen huoneiston malliin.

## Muutokset
1. Lisätään yksi yhteinen kohdistus kohdesivujen ja katselun mallien välille. Karhupirtti avaa Karhupirtin. Skistarin numerokohtaiset mallit kohdistetaan vastaaviin kohdesivuihin. Varmistetaan erikseen 53 m²:n kolmion soveltuvuus 211- ja 212-kohteisiin ennen linkittämistä; pelkkää samankokoisuutta ei pidetä todisteena samasta pohjaratkaisusta.
2. Lisätään linkki tilatietojen alle vain varmistetuille kohteille. Tekstit: ”Katso pohjaratkaisu 3D:nä” ja ”View the layout in 3D”. Suomenkieliseltä sivulta avataan suomi, englanninkieliseltä englanti. Muilla kielillä katselu avataan englanniksi ja linkkiteksti lokalisoidaan sivun kielelle.
3. Lisätään `/3d`-sivulle kohde- ja huoneistoparametrien tuki. Esimerkiksi `/3d?home=skistar&unit=210&lang=en`. Valinta välitetään myös eristetylle katselulle, jotta asiakas näkee heti oikean mallin eikä joudu valitsemaan sitä itse.
4. Säilytetään kohteen ja kielen vaihtaminen katselussa. Virheellinen tai puuttuva parametri palautuu turvallisesti nykyiseen oletusnäkymään.
5. Säilytetään Auto-seinät oletuksena molemmissa katseluissa ja nykyinen kaksikielinen pohjaratkaisuhuomautus. Katselu pysyy eristettynä eikä raskasta mallia ladata kohdesivulla ennen linkin avaamista.

## Rajaukset
Ei muutoksia varauslinkkeihin, olemassa oleviin kohdekuvauksiin, hakukoneiden metatietoihin, sivukarttaan tai muihin sivuihin. Ei uusia koristeita tai animaatioita. `/3d` säilyy hakukoneilta pois rajattuna.

## Tekniset yksityiskohdat
- Kohdistus pidetään pienessä yhteisessä moduulissa; hyväksytään vain tunnetut kohteet ja mallivalinnat.
- Katselun valmistelussa muutetaan vain valinnan alustusta ja käyttöliittymän ohjausta, ei mallidataa tai renderöintiä.
- Kehysten `sandbox="allow-scripts"` säilytetään, eikä eristystä väljennetä.

## Tarkistukset
- Pienet testit jokaiselle kohdistukselle sekä puuttuville ja virheellisille parametreille.
- Selaintarkistus puhelin- ja tietokonekoossa: linkki kohdesivulta avaa uuden välilehden, oikean kohteen, oikean Skistar-valinnan ja oikean kielen.
- Tarkistetaan Auto-oletus, huomautus ja kielen vaihto molemmissa kohteissa.
- Varmistetaan, ettei mallittomille kohteille ilmesty linkkiä ja että varauslinkit säilyvät ennallaan.
- Tarkistetaan konsolivirheet ja muutosten jälkeinen tyyppitarkistus.
