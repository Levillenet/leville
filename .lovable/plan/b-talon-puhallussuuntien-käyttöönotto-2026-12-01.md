# B-talon puhallussuuntien käyttöönotto

## Tavoite
Käytetään B-talon pumppuihin nyt asetettuja puhallussuuntia huoneistokohtaisina oletuksina. Jos vieras muuttaa suuntaa, pumppu palauttaa sen oletukseen säädettävän viiveen jälkeen.

## Tarkistettu nykytila
- Tallennetuissa asetuksissa B-talon pumput ovat B1, B2, B3 ja B4.
- Näillä pumpuilla puhallussuunnan automaattinen palautus on pois päältä, eikä pysty- tai vaakasuunnan oletusta ole vielä tallennettu.
- Puhallussuunnan palautusviive on kaikilla neljällä 60 minuuttia.

## Toteutus hyväksynnän jälkeen
1. Luetaan jokaisen B1–B4-pumpun todelliset nykyiset pysty- ja vaakasuunnat MELCloudista. Käytetään juuri näitä arvoja, ei yhteistä arvausta tai mallin tehdasasetuksia.
2. Tallennetaan jokaisen pumpun tuetut suunta-arvot sen omiksi oletuksiksi ja kytketään automaattinen palautus päälle. Jos arvoa ei saada luotettavasti tai suuntaohjaus ei ole tuettu, kyseistä suuntaa ei aktivoida ja poikkeama ilmoitetaan.
3. Säilytetään nykyinen 60 minuutin palautusviive, jota voi myöhemmin säätää pumppukohtaisesti kuten lämpötilan palautusta.
4. Varmistetaan hallintanäkymästä, että kaikkien neljän pumpun oletukset, viive ja palautuksen tila näkyvät oikein. Tarkistetaan seuraavan taustatarkistuksen tulos ja mahdolliset virheet. Ei muuteta pumpun suuntaa tarkoituksella koetta varten ilman erillistä lupaa.

## Rajaus
Muille pumpuille ei tehdä muutoksia. Lämpötila, puhallusnopeus ja muut asetukset säilyvät ennallaan. Sivuston ulkoasua ei muuteta.

## Tekniset yksityiskohdat
Käytetään olemassa olevaa suojattua MELCloud-asetusten tallennusta ja puhallussuunnan palautuslogiikkaa. Palautus suoritetaan viiveen päätyttyä seuraavassa taustatarkistuksessa, turvallisuustarkistusten salliessa sen. Uutta toimintoa tai tietokantataulua ei tarvita.
