# Levin keskustan lämpötila Shelly-anturilta

## Tavoite
Näytetään sivuston yläpalkissa omistajan Shelly Add-on -ulkoanturin mittaama Levin keskustan lämpötila. Lukeman nimi on ”Levin keskusta” / ”Levi centre”, myös plusasteilla.

## Varmistettu nykytilanne
- Yläpalkin WeatherWidget hakee nykyisen lämpötilan Open-Meteosta Kittilän koordinaateilla 67.6603, 24.9076.
- Sama näkymä näyttää seuraavan 24 tunnin kylmimmän ennustelämpötilan ja lumimäärän.
- Omistaja lukee anturinsa tiedot Shelly Smart Controlista.
- Valmista Shelly-yhteyttä ei löytynyt käytettävissä olevista yhteyksistä tai liitäntäluettelosta.
- Shellyn dokumentaatio tarjoaa laitteen tilan lukemiseen pilvirajapinnan. Vanha rajapinta on poistumassa; käytetään dokumentoitua v2-versiota.

## Toteutusjärjestys
1. Hyväksynnän jälkeen yksilöidään Shelly-laite ja ulkolämpötilaa mittaava Add-on-anturi. Varmistetaan oikea anturikanava vertaamalla lukemaa Smart Controlissa näkyvään arvoon; laitteen omaa sisälämpötilaa ei saa käyttää ulkolämpötilana.
2. Määritetään turvallinen Shelly-yhteys. Tarvitaan laitteen tunniste, tilin pilvipalvelimen osoite ja käyttöavain. Käyttöavain syötetään vain suojattuun yhteyslomakkeeseen, ei keskusteluun tai julkiseen sivukoodiin. Shellyn käyttöavain voi oikeuttaa myös laitteiden ohjaukseen, joten sitä käsitellään tämän mukaisesti.
3. Luetaan valitun anturin lämpötila Lovable Cloudissa. Toteutus ei ohjaa laitteita tai muuta niiden asetuksia. Julkiseen vastaukseen annetaan vain lämpötilalukema, saatavilla oleva mittausajankohta ja tuoreustila; muut laite- ja tilitiedot jätetään pois.
4. Säilytetään viimeisin lukema ja sen ajankohdat Lovable Cloudissa. Ehdotettu hakuväli on viisi minuuttia yhteisellä taustahaulla, ei erillisellä Shelly-kutsulla jokaiselta vierailijalta. Mittausajankohta ja palvelun hakuaika erotetaan toisistaan: uusi hakuaika ei tee vanhasta mittauksesta tuoretta.
5. Vaihdetaan vain yläpalkin nykyinen lämpötila anturilukemaksi. Näytetään lähde ”Levin keskusta” / ”Levi centre” ja viimeisen mittauksen aika tilaa säästävissä lisätiedoissa.
6. Säilytetään Open-Meteon sääkuvake, kylmin 24 tunnin ennuste ja lumimäärä. Anturilukema erotetaan ennusteesta sanallisesti; ennustetta tai lumimäärää ei esitetä Shellyn mittauksena.
7. Ehdotettu vanhenemisraja on 15 minuuttia. Puuttuva, virheellinen, offline-tilassa oleva tai vanhentunut mittaus näytetään ilmoituksena ”Mittaus ei saatavilla”, ei vanhana ajantasaiselta näyttävänä lukemana. Open-Meteon lukemaa ei vaihdeta huomaamatta ”Levin keskusta” -nimen alle.
8. Tarkistetaan todellinen anturilukema Smart Controlia vasten sekä yläpalkin toiminta suomeksi ja englanniksi tietokoneella ja puhelimella.

## Tekniset yksityiskohdat
- Shelly-yhteys toteutetaan palvelinpuolisena mukautettuna liitäntänä dokumentoidun v2-lukurajapinnan kautta. Sen tarkka tunnistautumistapa ja toimivuus varmennetaan ennen sivuston tiedonlähteen vaihtamista.
- Taustahaku ja julkinen lukutoiminto erotetaan: vain taustahaku saa käyttää Shellyn tunnuksia. Ulkopuolinen kutsuja ei saa valita laitetta tai palvelinosoitetta eikä käynnistää Shellyn ohjauskomentoja.
- Rajattu viimeisimmän mittauksen tallennus ei tarkoita lämpötilahistorian rakentamista.
- Testataan oikean anturikanavan valinta, nolla- ja miinusasteet, puuttuva arvo, offline-tila sekä vanhenemisraja. Käyttöliittymässä tarkistetaan lähteen ja ennusteen erottaminen sekä päällekkäisyyksien puuttuminen.

## Rajaus ja käyttöönoton edellytykset
Muita sääsivuja, lumigraafeja, lämpöpumppujen toimintaa tai Shelly-laitteiden asetuksia ei muuteta. Projektimuistia ei päivitetä tässä suunnitelmassa.

Käyttöönotto odottaa suunnitelman hyväksyntää, laitteen ja anturikanavan yksilöintiä sekä suojatun Shelly-yhteyden määrittämistä. Jos anturin mittauksen tuoreutta ei voida varmistaa rajapinnasta, siitä kerrotaan ennen julkisen lämpötilan vaihtamista.

## Lähteet
- https://shelly-api-docs.shelly.cloud/cloud-control-api/
- https://shelly-api-docs.shelly.cloud/cloud-control-api/communication-v2/
