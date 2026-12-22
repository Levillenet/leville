import { useQuery } from "@tanstack/react-query";
import { Helmet } from "react-helmet-async";
import { Button } from "@/components/ui/button";
import viewerAsset from "@/assets/skistar-levi-53m2-viewer.html.asset.json";

/** Keep the supplied self-contained viewer isolated from the visitor app. */
const Skistar3DTest = () => {
  const viewer = useQuery({
    queryKey: ["skistar-3d-viewer", viewerAsset.asset_id],
    queryFn: async ({ signal }) => {
      const response = await fetch(viewerAsset.url, { signal });
      if (!response.ok) throw new Error("Katselusivun lataaminen epäonnistui.");
      const html = await response.text();
      if (!html.includes('<canvas id="view"') || !html.includes('<script id="data"')) {
        throw new Error("Katselusivun tiedostoa ei voitu avata.");
      }
      return html;
    },
    staleTime: Infinity,
    retry: false,
    refetchOnWindowFocus: false,
  });

  return (
    <>
      <Helmet>
        <html lang="fi" />
        <title>Skistar Levi | 53 m² – 3D-testi</title>
        <meta name="robots" content="noindex, nofollow" />
      </Helmet>
      <main className="fixed inset-0 bg-background" aria-label="Skistar 3D-testi">
        {viewer.data ? (
          <iframe
            title="Skistar Levi 53 m² – 3D-katselu"
            srcDoc={viewer.data}
            sandbox="allow-scripts"
            allow="fullscreen"
            className="block h-full w-full border-0"
          />
        ) : (
          <div className="flex h-full flex-col items-center justify-center gap-4 px-6 text-center">
            {viewer.isError ? (
              <>
                <p role="alert">3D-katselun lataaminen epäonnistui. Tarkista verkkoyhteys ja yritä uudelleen.</p>
                <Button onClick={() => void viewer.refetch()}>Yritä uudelleen</Button>
              </>
            ) : (
              <p role="status">Avataan huoneistoa…</p>
            )}
          </div>
        )}
      </main>
    </>
  );
};

export default Skistar3DTest;