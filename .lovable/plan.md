# Oma ulkolämpötila lämpöpumppujen graafiin

## Tarkistettu nykytilanne
- Lämpötilagraafi käyttää ensisijaisesti Open-Meteon arviota (`actual_outdoor_temp`). Sen puuttuessa se näyttää MELCloudin arvon (`outdoor_temperature`).
- Viimeisissä tarkistetuissa historiariveissä Open-Meteon arvo oli −18,3 °C ja MELCloudin arvot −14/−13 °C. Oma Shelly-palvelu vastasi samalla tarkistuskerralla −16,9 °C. Lukemat eivät ole täsmälleen samalta sekunnilta.
- Yläpalkissa käytetty oma anturipalvelu palauttaa lämpötilan ja mittausajan. Se hylkää yli 30 minuuttia vanhan, epäuskottavan tai offline-laitteen mittauksen.
- Nykyistä Open-Meteon arvoa käytetään myös pumpun automatiikassa ja vertailulaskennassa. Sitä ei vaihdeta tämän graafimuutoksen yhteydessä.

## Toteutus
1. Lue sama oma Shelly-mittaus nykyisen lämpöpumppujen historian tallennuksen yhteydessä, kerran kutakin tarkistuskertaa kohti ja yhteisesti kaikille pumpuille. Käytä olemassa olevaa lämpötilapalvelua ja sen tuoreussääntöjä; älä tee erillisiä anturikutsuja jokaiselle pumpulle.
2. Tallenna oma lämpötila ja sen todellinen mittausaika erillisinä historiatietoina. Säilytä nykyiset Open-Meteon ja MELCloudin kentät muuttumattomina, jotta automatiikka ei muutu.
3. Käytä lämpötilagraafissa ensisijaisesti omaa tallennettua mittausta. Näytä lähde pisteen tiedoissa: **Levin keskusta · oma anturi**. Jos oma mittaus puuttuu, käytä Open-Meteon arviota ja merkitse se **Open-Meteo · arvio**. Älä käytä MELCloudin lukemaa tämän graafin ulkolämpötilan varatietona; jos molemmat lähteet puuttuvat, jätä aukko.
4. Säilytä vanha historia sellaisenaan. Ennen käyttöönottoa tallennetut Open-Meteon arvot näkyvät arvioina; nykyistä Shelly-lukemaa ei kopioida menneisiin ajankohtiin.
5. Säilytä 24 tunnin, 7 päivän ja 30 päivän valinnat. Pidemmissä näkymissä laske tuntikohtaiset keskiarvot omalle mittaukselle ja arviolle erikseen ja säilytä lähdetieto. Tuntipisteelle, jossa on omia havaintoja, käytä omien havaintojen keskiarvoa.

## Rajaus
- Muutos koskee lämpötilahistorian ulkolämpötilakäyrää ja sen vaatimaa tallennusta.
- Huone- ja tavoitelämpötilat, pumppujen asetukset, ohjaus, pakkasrajat, puhallussuunnan palautus sekä palautumisnopeuden analyysi pysyvät ennallaan.
- Pumpun yleiskortin nykyistä Ulko-lukemaa ei muuteta tässä työssä.
- Sivuston yläpalkin lämpötilan esitystapaa ei muuteta.

## Tekniset yksityiskohdat
- Lisää `heat_pump_history`-tauluun nullable-kentät omalle anturilämpötilalle ja mittausajalle. Käytä nykyisiä käyttöoikeuksia; älä avaa historiaa julkiseksi.
- `melcloud-cron` lukee anturipalvelun rajatulla odotusajalla. Virhe tai puuttuva mittaus ei saa estää historian tallennusta tai pumpun automatiikkaa.
- `melcloud-api` palauttaa uudet kentät historiassa ja tuntikoosteissa.
- `HeatPumpHistory` valitsee lähteen, näyttää sen pisteen tiedoissa eikä nimeä vanhaa arviota anturimittaukseksi.
- Nykyinen `actualOutdoorTemp` ja sen käyttö automatiikassa säilyvät ennallaan. Älä korvaa yhteistä Open-Meteon hakufunktiota Shelly-haulla.

## Varmistus
- Testaa oman mittauksen ensisijaisuus, nolla ja pakkaslukemat, puuttuva/vanhentunut mittaus, Open-Meteon varatieto, molempien puuttuminen sekä tuntikoosteen lähteen valinta.
- Tarkista, ettei anturipalvelun virhe estä muuta tallennusta ja ettei automatiikan lämpötilalähde muutu.
- Varmista oikealla uudella historiarivillä, että anturilukema ja mittausaika tallentuvat.
- Tarkista graafi kirjautuneena puhelimella ja tietokoneella kaikissa kolmessa aikavälissä: lähdetekstit, vanha historia ja uusi oma mittaus.

## Lopputulos
Lämpöpumppujen graafin uusi ulkolämpötilahistoria perustuu ensisijaisesti samaan Levin keskustan omaan Shelly-anturiin kuin sivuston yläpalkki. Vanha historia ja katkot erottuvat sääpalvelun arvioina ilman muutoksia pumpun ohjaukseen.
