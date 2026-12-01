import { useState } from "react";
import { Mountain } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Language } from "@/translations";

interface Levi3DMapProps {
  lang?: Language;
}

const strings = {
  fi: {
    text: "Interaktiivinen 3D-malli Levitunturista: rinteet, hissit, ladut, palvelut ja majoituksemme.",
    button: "Avaa 3D-kartta",
    note: "Lataus noin 11 Mt",
    disclaimer:
      "Kartta ei ole Levin virallinen rinnekartta. Se on tarkoitettu havainnollistamaan paikkojen ja majoitusten sijaintia Levillä.",
  },
  en: {
    text: "Interactive 3D model of Levi fell: slopes, lifts, ski trails, services and our accommodation.",
    button: "Open the 3D map",
    note: "About 11 MB download",
    disclaimer:
      "This is not the official Levi piste map. It illustrates where places and accommodation are located in Levi.",
  },
};

/** The 3D app is ~11 MB, so the iframe is mounted only after an explicit click. */
const Levi3DMap = ({ lang = "fi" }: Levi3DMapProps) => {
  const [open, setOpen] = useState(false);
  const t = lang === "fi" ? strings.fi : strings.en;

  return (
    <div className="w-full">
      <div className="w-full h-[75vh] md:h-auto md:aspect-[16/10] rounded-xl overflow-hidden border border-border/30 bg-card">
        {open ? (
          <iframe
            src={lang === "fi" ? "/levi-3d/index.html" : "/levi-3d/index.html?lang=en"}
            title="Levi 3D"
            loading="lazy"
            allow="fullscreen"
            className="w-full h-full border-0"
          />
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center text-center gap-5 px-6 bg-gradient-to-b from-background via-card to-muted">
            <Mountain className="w-14 h-14 text-primary" aria-hidden="true" />
            <p className="text-foreground max-w-md">{t.text}</p>
            <Button size="lg" onClick={() => setOpen(true)}>
              {t.button}
            </Button>
            <p className="text-xs text-muted-foreground">{t.note}</p>
          </div>
        )}
      </div>
      <p className="mt-3 text-xs text-muted-foreground">{t.disclaimer}</p>
    </div>
  );
};

export default Levi3DMap;
