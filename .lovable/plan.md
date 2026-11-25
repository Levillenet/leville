# leville.net ei toimi — DNS-asetukset rikki

## Diagnoosi (tarkistettu 25.11.2026)

Sivusto itsessään toimii: `leville.lovable.app` vastaa normaalisti (HTTP 200). Vika on verkkotunnuksen DNS-asetuksissa Zonerilla:

1. **leville.net (ilman www:tä)** ohjaa osoitteeseen `84.34.166.69` (Zonerin palvelin), joka ei vastaa mitään. Tätä osoitetta ei ole kytketty Lovableen lainkaan.
2. **www.leville.net** on kytketty projektiin, mutta sen A-tietue on muuttunut: DNS näyttää Cloudflaren osoitteita (`188.114.96.0`, `188.114.97.0`) odotetun `185.158.133.1`:n sijaan. Tila on "drifted" — joku on muuttanut tietueita Zonerilla tai kytkenyt Cloudflare-välityspalvelimen päälle, mikä katkaisi yhteyden Lovableen.

Molemmat osoitteet vastaavat tällä hetkellä tyhjää — siksi sivu ei aukea.

## Korjaussuunnitelma

DNS-tietueet korjataan Zonerin hallinnassa (minä en pääse niihin käsiksi — ne ovat teidän palveluntarjoajallanne):

1. **www.leville.net**: aseta A-tietue takaisin arvoon `185.158.133.1`. Jos Cloudflare-välityspalvelin (oranssi pilvi) on päällä, kytke se pois ("DNS only") tai poista Cloudflaren osoitteet.
2. **leville.net (apex)**: vaihda A-tietue osoitteesta `84.34.166.69` → `185.158.133.1`.
3. TXT-tietue `_lovable.www.leville.net` on jo kunnossa, sitä ei tarvitse koskea.
4. Kun tietueet on korjattu, klikkaa **Project Settings → Domains → Check again** — Lovable varmistaa tietueet ja uusii varmenteen, yleensä minuuteissa.

## Mitä minä teen

- Kytken `leville.net`-apexosoitteen projektiin (tällä hetkellä vain `www.leville.net` on kytkettynä), jotta molemmat osoitteet toimivat ja www ohjaa apex:iin muistin mukaisesti.
- Varmistan korjauksen jälkeen, että molemmat osoitteet vastaavat ja ohjaavat oikein.

## Tekniset tiedot

- Odotettu A-tietue molemmille: `185.158.133.1`
- www.leville.net TXT-varmennus: `_lovable.www.leville.net` = `lovable_verify=8fd3da77…` (jo kunnossa)
- Projektin tila: julkaistu, ei ongelmia palvelimella
