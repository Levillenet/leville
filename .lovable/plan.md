# Puhallussuunnan kuvat MELCloud-sovelluksen näköisiksi

## Tavoite
Hallintanäkymän puhallussuuntakuvat piirretään samalla tavalla kuin lähettämässäsi MELCloud-kuvassa, jotta sovelluksen ja hallinnan näkymää voi verrata suoraan toisiinsa.

## Mitä muuttuu
- Nykyiset ohuet nuolet ja laitetta kuvaava laatikko poistuvat.
- Tilalle tulee viisi paksua, pyöreäpäistä palkkia viuhkana vaalealla taustalaatikolla, kuten sovelluksessa.
- Valittu asento näkyy kirkkaana ja muut neljä himmeinä.
- Pystysuunta: viuhka aukeaa oikeasta yläkulmasta vasemmalle alas. Asento 1 on ylin, lähes vaakasuora palkki ja asento 5 alin, lähes pystysuora.
- Vaakasuunta: viisi palkkia vierekkäin, alaspäin levenevänä viuhkana. Asento 1 on vasemmalla ja asento 5 oikealla.
- Automaattinen ja Heilunta saavat sovelluksen kaltaiset kuvakkeet (kiertävät nuolet, viuhka kaarinuolella), ja viuhkan palkit näkyvät silloin kaikki himmeinä.
- Jaettu (vaakasuunnassa) näyttää reunimmaiset palkit kirkkaina.
- Sama kuva on käytössä kolmessa paikassa: nykyinen suunta, palautuksen oletus ja valikon vaihtoehdot.

## Mikä ei muutu
- Pumppujen asetukset, B-talon tallennetut oletukset, palautusviive ja palautuksen toiminta pysyvät ennallaan.
- Tekstit kuvien alla ("4", "1 · Ylös" jne.) säilyvät.

## Tarkistus
- Kuvakaappauksesi vastaa B-talon tallennettua asentoa 4 / 4. Vertaan hallinnan kuvaa siihen: pystysuunnassa neljäs palkki ylhäältä ja vaakasuunnassa neljäs vasemmalta pitää olla kirkkaana.
- Tarkistan näkymän tietokoneella ja puhelimella, vaaleassa ja tummassa teemassa.

## Tekniset tiedot
- `src/components/admin/VaneDirectionIcon.tsx`: SVG piirretään uudelleen. Palkit ovat `line`-elementtejä pyöreillä päillä (stroke-linecap round), koordinaatit kiinteinä taulukkoina kummallekin akselille; taustana pyöristetty `rect` `fill-muted`-värillä. Valittu palkki `text-foreground`/`text-primary`, muut himmennettynä. Kompakti koko valikossa säilyy.
- `src/lib/vaneDirection.ts`: arvojen tulkinta (0 automaattinen, 1–5 asennot, 7/12 heilunta, 8 jaettu) ei muutu, joten `scripts/vaneDirection.test.ts` pysyy voimassa; ajetaan se uudelleen.
- `src/components/admin/VaneRecoverySettings.tsx`: vain pienet asettelumuutokset, jos uusi kuvasuhde sitä vaatii.
- Kuvat esittävät suhteellisia asentoja, eivät mitattuja kulmia (AGENTS.md:n sääntö säilyy).

## Valinnaiset ideat
- Palkkia napauttamalla voisi valita oletuksen suoraan kuvasta, kuten sovelluksessa, pudotusvalikon rinnalla.
