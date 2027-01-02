# Levi-iltaelämänäkymien poistaminen huoneistokuvauksista

## Löydökset
Sivuston teksteistä löytyy neljä poistettavaa mainintaa:
- **Levi Glacier A4**, suomi: ”Parvekkeelta näkee Levin iltaelämän.”
- **Levi Glacier A6**, suomi: sama lause.
- **Levi Glacier A4**, englanti: ”From the balcony you can follow Levi's evening life.”
- **Levi Glacier A6**, englanti: sama lause.

Muissa teksteissä ei löytynyt vastaavia väitteitä asunnosta, parvekkeelta, terassilta tai ikkunasta näkyvästä ilta- tai yöelämästä.

## Muutos
1. Poista suomenkielinen lause **Levi Glacier A4:n** ja **A6:n** pitkistä kuvauksista.
2. Poista vastaava englanninkielinen lause samojen huoneistojen kuvauksista.
3. Säilytä edeltävä neutraali tieto siitä, että parvekkeet avautuvat kadulle ja Hullu Poro Areenan suuntaan.
4. Älä muuta yleisiä Levin afterski- ja iltaelämäoppaita, alue- tai vertailusivuja, koska ne eivät väitä iltaelämän näkyvän asunnosta.

## Tekniset kohdat
- `src/data/propertyTranslationsFi.ts`: kaksi lauseen poistoa.
- `src/data/propertyTranslationsEn.ts`: kaksi lauseen poistoa.
- Ei tietokanta-, reititys-, metatieto- tai tyylimurutoksia.

## Tarkistus
- Etsi uudelleen suomen- ja englanninkieliset lauseet sekä lähellä olevat ilta-/yöelämän ja parveke/asunto-yhdistelmät; tuloksena ei saa olla vastaavia näkymäväitteitä.
- Avaa esikatselussa Glacier A4:n ja A6:n suomen- ja englanninkieliset kohdesivut ja varmista, että lauseet ovat poistuneet ja muu parvekekuvaus näkyy oikein.
- Varmista, että käännöstarkistus on virheetön.
