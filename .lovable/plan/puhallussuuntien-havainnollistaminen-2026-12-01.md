# Puhallussuuntien havainnollistaminen

## Tavoite
Näytetään lämpöpumppujen hallinnassa puhallussuunnat kuvallisesti MELCloud-sovelluksen tapaan, jotta pelkistä asentojen numeroista ei tarvitse päätellä suuntaa.

## Tarkistettu nykytila
Puhallussuunnan palautuksen asetuksissa nykyinen suunta ja oletuksen valinta esitetään tekstinä. Väliasennot näkyvät pääosin numeroina.

## Muutos
- Lisätään pystysuuntaan sivulta nähty suuntakuvio ja vaakasuuntaan ylhäältä nähty suuntakuvio. Korostettu nuoli tai siiveke osoittaa valittua asentoa.
- Näytetään **Nykyinen suunta** ja **Palautuksen oletus** erikseen, jotta vieraan tekemä muutos ei sekoitu tallennettuun oletukseen.
- Lisätään samat pienet suuntakuvat oletuksen valikon vaihtoehtoihin ja valittuun arvoon; asentojen numerot säilyvät vertailua varten.
- Automaattinen asento, heilunta ja jaettu puhallus saavat omat selvästi erottuvat symbolinsa. Tuntematonta arvoa ei esitetä arvattuna suuntana.
- Säilytetään nykyiset valikot, automaattisen palautuksen kytkin, viivesäädin ja tilailmoitukset. Näytetään edelleen vain pumpun tukemat vaihtoehdot.

## Rajaus
Muutos koskee vain esitystapaa. Pumppujen nykyisiä suuntia, tallennettuja oletuksia, palautusviiveitä tai automaattisen palautuksen toimintaa ei muuteta. Tavoitteena on vastaava havainnollisuus, ei sovelluksen tarkka ulkoasukopio.

## Tekniset yksityiskohdat
Toteutetaan yhteinen kevyt suuntakuvio olemassa olevan puhallussuunnan asetusten yhteyteen. Käytetään nykyisiä MELCloud-arvoja ja sivuston värejä. Kuvio esittää suhteellisen asennon, ei lupaa tarkkaa puhalluskulmaa asteina.

## Tarkistus
Varmistetaan suuntakuvien vastaavuus asetusten arvoihin, kaikkien erikoistilojen esitys ja luettavuus puhelimella sekä tietokoneella. Tarkistetaan kirjautuneena oikeiden pumppujen nykyisten suuntien ja oletusten näkyminen muuttamatta niiden asetuksia.
