import { useLocation } from "react-router-dom";
import SeoMeta from "@/components/SeoMeta";
import HreflangTags from "@/components/HreflangTags";
import JsonLd from "@/components/JsonLd";
import Header from "@/components/Header";
import SubpageBackground from "@/components/SubpageBackground";
import Breadcrumbs from "@/components/Breadcrumbs";
import PageCTA from "@/components/PageCTA";
import Footer from "@/components/Footer";
import StickyBookingBar from "@/components/StickyBookingBar";
import ReadNextSection, { ReadNextLink } from "@/components/guide/ReadNextSection";
import Levi3DMapEmbed from "@/components/Levi3DMap";
import { getBreadcrumbSchema } from "@/utils/structuredData";
import { Language } from "@/translations";

interface Levi3DMapPageProps {
  lang?: Language;
}

const BOOKING_URL = "https://app.moder.fi/levillenet";

const Levi3DMap = ({ lang = "fi" }: Levi3DMapPageProps) => {
  const location = useLocation();

  const translations = {
    fi: {
      meta: {
        title: "Levin 3D-kartta – rinteet, hissit ja majoitukset | Leville",
        description:
          "Pyöritä Levitunturia 3D-mallina: katso rinteet, hissit, ladut, palvelut ja majoitustemme sijainti. Löydä sopiva majoitus ja varaa suoraan.",
        canonical: "https://leville.net/levi/3d-kartta",
      },
      home: "Etusivu",
      homeHref: "/",
      leviHref: "/levi",
      breadcrumbLabel: "3D-kartta",
      h1: "Levin 3D-kartta: rinteet, hissit ja majoitukset",
      intro:
        "Pyöritä ja zoomaa Levitunturia ja katso, mitä tunturin eri puolilla on. Napauta rinnettä, hissiä, palvelua tai majoitusta, niin näet sen tiedot.",
      sidesTitle: "Tunturin puolet",
      sides: [
        "Eturinteet – kylän puoli, Zero Point ja gondoli.",
        "Etelärinteet (South) – aurinkoinen puoli ja lasten Leevilandia.",
        "Koillis- ja itärinteet – Levi Six ja Utsuvaaran suunta.",
        "Länsirinteet – Levi West ja Gondoli 2000.",
      ],
      staysTitle: "Majoituksemme kartalla",
      staysText:
        "Kaikki majoituksemme ovat Levin keskustassa. Levi Glacier ja Hiihtäjänkujan huoneistot ovat alle 200 metrin kävelymatkan päässä eturinteestä, Karhupirtti noin 300 metrin ja Skistar-huoneistot noin 750 metrin päässä.",
      bookingLink: "Katso vapaat majoitukset ja varaa suoraan",
      fellCameraLink: "Tunturissa? Katso puhelimen kameralla, mitä tuntureita näet",
      fellCameraHref: "/tunturit",
      readNextTitle: "Lue myös",
      readNext: [
        { title: "Majoitukset", desc: "Huoneistot ja mökit Levin keskustassa", href: "/majoitukset" },
        { title: "Laskettelu Levillä", desc: "Rinteet, hissit ja vinkit", href: "/opas/laskettelu-levi" },
        { title: "Hiihto Levillä", desc: "Ladut ja reitit", href: "/opas/hiihtoladut-levi" },
        { title: "Interaktiivinen Levin kartta", desc: "Etäisyydet, taksihinnat ja kävelyajat", href: "/levi-map" },
      ] as ReadNextLink[],
    },
    en: {
      meta: {
        title: "Levi 3D Map – Slopes, Lifts & Accommodation | Leville",
        description:
          "Explore Levi fell in 3D: slopes, lifts, ski trails, services and where our apartments are. Find the right location and book direct.",
        canonical: "https://leville.net/en/levi-3d-map",
      },
      home: "Home",
      homeHref: "/en",
      leviHref: "/en/levi",
      breadcrumbLabel: "3D map",
      h1: "Levi 3D map: slopes, lifts and accommodation",
      intro:
        "Rotate and zoom Levi fell to see what is on each side of it. Tap a slope, a lift, a service or an apartment to see its details.",
      sidesTitle: "The sides of the fell",
      sides: [
        "Front slopes – the village side, Zero Point and the gondola.",
        "South slopes – the sunny side and Leevilandia for kids.",
        "North-east and east slopes – Levi Six and the Utsuvaara side.",
        "West slopes – Levi West and Gondola 2000.",
      ],
      staysTitle: "Our accommodation on the map",
      staysText:
        "All our accommodation is in Levi centre. Levi Glacier and the Hiihtäjänkuja apartments are under 200 m on foot from the front slope, Bear Lodge Karhupirtti about 300 m and the Skistar apartments about 750 m.",
      bookingLink: "Check availability and book direct",
      fellCameraLink: "On the fell? Use your phone camera to see which fells are in view",
      fellCameraHref: "/en/fells",
      readNextTitle: "Read next",
      readNext: [
        { title: "Accommodations", desc: "Apartments and cabins in Levi centre", href: "/en/accommodations" },
        { title: "Skiing in Levi", desc: "Slopes, lifts and tips", href: "/guide/skiing-in-levi" },
        { title: "Cross-country skiing in Levi", desc: "Trails and routes", href: "/guide/cross-country-skiing-in-levi" },
        { title: "Interactive Levi map", desc: "Distances, taxi fares and walking times", href: "/levi-map" },
      ] as ReadNextLink[],
    },
  };

  const t = lang === "fi" ? translations.fi : translations.en;
  const pageLang: Language = lang === "fi" ? "fi" : "en";

  const customUrls: Partial<Record<Language, string>> = {
    fi: "/levi/3d-kartta",
    en: "/en/levi-3d-map",
  };

  const breadcrumbItems = [
    { label: t.home, href: t.homeHref },
    { label: "Levi", href: t.leviHref },
    { label: t.breadcrumbLabel, href: "" },
  ];

  return (
    <>
      <SeoMeta
        title={t.meta.title}
        description={t.meta.description}
        canonicalUrl={t.meta.canonical}
        lang={pageLang}
        ogType="website"
      />
      <HreflangTags currentPath={location.pathname} currentLang={pageLang} customUrls={customUrls} xDefaultLang="fi" />
      <JsonLd
        data={getBreadcrumbSchema([
          { name: t.home, url: `https://leville.net${t.homeHref}` },
          { name: "Levi", url: `https://leville.net${t.leviHref}` },
          { name: t.breadcrumbLabel, url: t.meta.canonical },
        ])}
      />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "WebPage",
          name: t.h1,
          description: t.meta.description,
          url: t.meta.canonical,
          inLanguage: pageLang,
          isPartOf: { "@type": "WebSite", name: "Leville.net", url: "https://leville.net" },
        }}
      />

      <div className="min-h-screen bg-background relative">
        <Header />
        <SubpageBackground />
        <Breadcrumbs items={breadcrumbItems} />

        <main className="pt-8 pb-20">
          <div className="container mx-auto px-4 max-w-5xl">
            <section className="mb-8">
              <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-foreground mb-4">{t.h1}</h1>
              <p className="text-muted-foreground max-w-3xl">{t.intro}</p>
            </section>

            <section className="mb-12">
              <Levi3DMapEmbed lang={lang} />
              <p className="mt-4">
                <a
                  href={t.fellCameraHref}
                  className="text-primary underline underline-offset-4 font-medium hover:text-primary/80"
                >
                  {t.fellCameraLink}
                </a>
              </p>
            </section>

            <section className="mb-12">
              <h2 className="text-2xl font-bold text-foreground mb-4">{t.sidesTitle}</h2>
              <ul className="list-disc pl-5 space-y-2 text-muted-foreground">
                {t.sides.map((s) => (
                  <li key={s}>{s}</li>
                ))}
              </ul>
            </section>

            <section className="mb-12">
              <h2 className="text-2xl font-bold text-foreground mb-4">{t.staysTitle}</h2>
              <p className="text-muted-foreground max-w-3xl">{t.staysText}</p>
              <p className="mt-4">
                <a
                  href={BOOKING_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-booking-source="levi-3d-map"
                  className="text-primary underline underline-offset-4 font-medium hover:text-primary/80"
                >
                  {t.bookingLink}
                </a>
              </p>
            </section>

            <ReadNextSection title={t.readNextTitle} links={t.readNext} />
          </div>
        </main>

        <PageCTA lang={pageLang} />
        <Footer lang={pageLang} />
        <StickyBookingBar lang={pageLang} />
      </div>
    </>
  );
};

export default Levi3DMap;
