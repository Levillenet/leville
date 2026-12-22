import { useQuery } from "@tanstack/react-query";
import { Helmet } from "react-helmet-async";
import { Button } from "@/components/ui/button";
import { useSearchParams } from "react-router-dom";
import viewerAsset from "@/assets/levi-apartments-3d.html.asset.json";

/** Keep the supplied self-contained viewer isolated from the visitor app. */
const Skistar3DTest = () => {
  const [params] = useSearchParams();
  const english = params.get("lang") === "en";
  const viewer = useQuery({
    queryKey: ["skistar-3d-viewer", viewerAsset.asset_id],
    queryFn: async ({ signal }) => {
      const response = await fetch(viewerAsset.url, { signal });
      if (!response.ok) throw new Error("Katselusivun lataaminen epäonnistui.");
      const html = await response.text();
      if (!html.includes('id="model"') || !html.includes('const homes=')) {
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
        <html lang={english ? "en" : "fi"} />
        <title>Levi | 3D</title>
        <meta name="robots" content="noindex, nofollow" />
      </Helmet>
      <main className="fixed inset-0 bg-background" aria-label={english ? "Levi 3D viewer" : "Levi 3D-katselu"}>
        {viewer.data ? (
          <iframe
            title="Levi 3D"
            srcDoc={english ? viewer.data.replace('fromHash();\n</script>', 'fromHash();document.getElementById("en").click();\n</script>') : viewer.data}
            sandbox="allow-scripts"
            allow="fullscreen"
            className="block h-full w-full border-0"
          />
        ) : (
          <div className="flex h-full flex-col items-center justify-center gap-4 px-6 text-center">
            {viewer.isError ? (
              <>
                <p role="alert">{english ? "Failed to load the 3D viewer. Check your connection and try again." : "3D-katselun lataaminen epäonnistui. Tarkista verkkoyhteys ja yritä uudelleen."}</p>
                <Button onClick={() => void viewer.refetch()}>{english ? "Try again" : "Yritä uudelleen"}</Button>
              </>
            ) : (
              <p role="status">{english ? "Opening apartment…" : "Avataan huoneistoa…"}</p>
            )}
          </div>
        )}
      </main>
    </>
  );
};

export default Skistar3DTest;