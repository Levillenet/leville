# Pumppukohtainen puhallussuunnan palautus

## Tavoite
Puhallussuunta palautetaan huoneistokohtaiseen oletukseen säädettävän viiveen jälkeen, samalla periaatteella kuin lämpötilan palautus.

## Muutokset
- Lisää jokaisen pumpun **Arvojen palautukset** -kohtaan puhallussuunnan asetukset: automaattinen palautus päälle/pois, pystysuunnan oletus ja vaakasuunnan oletus.
- Lisää oma palautusviive: **15–180 minuuttia, 15 minuutin askelin**, kuten nykyisessä lämpötilan palautuksessa. Alkuarvo 60 minuuttia; palautus oletuksena pois päältä, kunnes pumpulle on valittu oletussuunnat.
- Tarjoa vain pumpun tukemat suuntavalinnat. Jos vaakaohjausta ei tueta, sitä ei aseteta eikä palauteta. Tarkista MELCloudin suunta-arvot ja komentojen liput ennen käyttöönottoa.
- Kun poikkeama havaitaan, käynnistä viive. Uudet poikkeavat suunnat eivät aloita viivettä jatkuvasti uudelleen. Jos suunta palautuu oletukseen ennen määräaikaa, peruuta tarpeeton palautus.
- Näytä nykyinen suunta ja odottavan palautuksen aika pumpun tiedoissa. Palautuksen poistaminen käytöstä peruuttaa odottavan palautuksen; oletusten tai viiveen muutos laskee tilanteen uudelleen.
- Sulatuksen aikana ei lähetetä palautuskomentoa. Palautus tehdään seuraavalla turvallisella tarkistuksella. Viive alkaa muutoksen havaitsemisesta, ei kaukosäätimen painalluksesta.

## Tekniset toteutustiedot
- Laajenna olemassa olevia `heat_pump_settings`-asetuksia, `melcloud-api`-toimintoa ja `HeatPumpAdmin`-näkymää. Säilytä nykyinen ylläpidon tunnistautuminen ja katseluoikeuksien rajoitukset.
- Toteuta poikkeaman havaitseminen ja palautus nykyiseen `melcloud-cron`-tarkistukseen. Älä lisää uutta ajastettua tarkistusta tai muuta nykyistä tarkistusväliä.
- Lähetä vain tarvittavat suuntamuutokset: älä muuta lämpötilaa, puhallustehoa, käyttötilaa tai virtaa. Kirjaa onnistuneet palautukset ja virheet ilman tunnuksia tai muita salaisuuksia.
- Nykyiset lämpötilan ja puhallustehon palautukset säilyvät ennallaan.

## Varmistus
- Testaa 15 ja 180 minuutin viiverajat, pumppukohtaiset oletukset, poikkeaman ajastus, palautuksen peruutus sekä sulatuksen aikainen esto.
- Testaa, ettei epäonnistunut komento kuittaannu onnistuneeksi eikä puuttuva vaakaohjaus aiheuta komentoa.
- Tarkista ylläpidossa asetusten tallentuminen ja lukeminen takaisin. Varmista yhden sovitun pumpun palautus käytännössä ennen laajempaa käyttöönottoa; muita pumppuja ei aktivoida automaattisesti.
