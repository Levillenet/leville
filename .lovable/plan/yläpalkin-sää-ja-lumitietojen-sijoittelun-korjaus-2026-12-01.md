# Yläpalkin sää- ja lumitietojen sijoittelun korjaus

## Tarkistettu ongelma
Kuvassa säätiedot peittävät logoa. `Header.tsx` näyttää koko työpöytävalikon jo 768 pikselin leveydestä alkaen. Logolle ei ole varattu riittävää tilaa suhteessa säätietoihin, valikkolinkkeihin ja painikkeisiin.

## Korjaus
- Varataan logolle oma tila ja selkeä väli säätietoihin, jotta ne eivät voi mennä päällekkäin.
- Näytetään koko valikko ja laajat säätiedot vain riittävän leveällä näytöllä. Kapeammilla tietokonenäytöillä käytetään valikkopainiketta ja tiiviitä säätietoja, joissa lämpötila ja lumimäärä säilyvät näkyvissä.
- Säilytetään nykyinen ulkoasu, linkit ja sääarvojen hakutapa. Muihin sivun osiin ei tehdä muutoksia.

## Tekniset rajaukset ja tarkistus
- Muutokset rajataan yläpalkin asetteluun (`src/components/Header.tsx`) ja tarvittaessa säätietojen asetteluun (`src/components/WeatherWidget.tsx`).
- Sovitetaan näkyvyysrajat, logon koko ja joustavan rivin leveys yhteen; estetään säätietojen hallitsematon kutistuminen.
- Tarkistetaan selaimessa sääarvojen latauduttua 898, 1024, 1280 ja 1536 pikselin leveydet sekä puhelinnäkymä. Varmistetaan myös englanninkielinen yläpalkki, valikon toiminta ja ettei vaakasuuntaista ylivuotoa tai päällekkäisyyttä synny.