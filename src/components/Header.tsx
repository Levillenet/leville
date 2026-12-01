import { useState, useEffect, lazy, Suspense } from "react";
import { Menu, X, Search } from "lucide-react";
import { Link, useLocation } from "react-router-dom";
import { Button } from "@/components/ui/button";
import levilleLogo from "@/assets/leville-logo.png";
import WeatherWidget from "@/components/WeatherWidget";
import LanguageSelector from "@/components/LanguageSelector";
import { detectLanguageFromPath, routeConfig } from "@/translations";

// Search dialog + search index are loaded only when the user opens search.
const SiteSearch = lazy(() => import("@/components/SiteSearch"));

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpenState] = useState(false);
  const [searchMounted, setSearchMounted] = useState(false);
  const setIsSearchOpen = (open: boolean) => {
    if (open) setSearchMounted(true);
    setIsSearchOpenState(open);
  };

  // Ctrl/Cmd+K before the search chunk has loaded: mount and open it.
  // Once mounted, SiteSearch handles the shortcut itself.
  useEffect(() => {
    if (searchMounted) return;
    const down = (e: KeyboardEvent) => {
      if (e.key === "k" && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        setSearchMounted(true);
        setIsSearchOpenState(true);
      }
    };
    document.addEventListener("keydown", down);
    return () => document.removeEventListener("keydown", down);
  }, [searchMounted]);
  const location = useLocation();
  const currentLang = detectLanguageFromPath(location.pathname);

  // Navigation links based on current language
  const getNavLinks = () => {
    switch (currentLang) {
      case "en":
        return [
          { name: "Accommodations", href: routeConfig.accommodations.en },
          { name: "Last Minute", href: routeConfig.lastMinute.en, highlight: true },
          { name: "Levi Guide", href: routeConfig.levi.en },
          { name: "News", href: routeConfig.news.en },
          { name: "Contact", href: routeConfig.contact.en },
        ];
      case "sv":
        return [
          { name: "Boende", href: routeConfig.accommodations.sv },
          { name: "Sista Minuten", href: routeConfig.lastMinute.sv, highlight: true },
          { name: "Levi-guide", href: routeConfig.levi.sv },
          { name: "Nyheter", href: routeConfig.news.sv },
          { name: "Kontakt", href: routeConfig.contact.sv },
        ];
      case "de":
        return [
          { name: "Unterkünfte", href: routeConfig.accommodations.de },
          { name: "Last Minute", href: routeConfig.lastMinute.de, highlight: true },
          { name: "Levi-Reiseführer", href: routeConfig.levi.de },
          { name: "Aktuelles", href: routeConfig.news.de },
          { name: "Kontakt", href: routeConfig.contact.de },
        ];
      case "es":
        return [
          { name: "Alojamientos", href: routeConfig.accommodations.es },
          { name: "Última Hora", href: routeConfig.lastMinute.es, highlight: true },
          { name: "Guía de Levi", href: routeConfig.levi.es },
          { name: "Noticias", href: routeConfig.news.es },
          { name: "Contacto", href: routeConfig.contact.es },
        ];
      case "fr":
        return [
          { name: "Hébergements", href: routeConfig.accommodations.fr },
          { name: "Dernière Minute", href: routeConfig.lastMinute.fr, highlight: true },
          { name: "Guide de Levi", href: routeConfig.levi.fr },
          { name: "Actualités", href: routeConfig.news.fr },
          { name: "Contact", href: routeConfig.contact.fr },
        ];
      case "nl":
        return [
          { name: "Accommodaties", href: routeConfig.accommodations.nl },
          { name: "Last Minute", href: routeConfig.lastMinute.nl, highlight: true },
          { name: "Levi-gids", href: routeConfig.levi.nl },
          { name: "Nieuws", href: routeConfig.news.nl },
          { name: "Contact", href: routeConfig.contact.nl },
        ];
      default: // Finnish
        return [
          { name: "Majoitukset", href: routeConfig.accommodations.fi },
          { name: "Äkkilähdöt", href: routeConfig.lastMinute.fi, highlight: true },
          { name: "Levi-opas", href: routeConfig.levi.fi },
          { name: "Ajankohtaista", href: routeConfig.news.fi },
          { name: "Yhteystiedot", href: routeConfig.contact.fi },
        ];

    }
  };

  const navLinks = getNavLinks();
  const bookNowText: Record<string, string> = {
    fi: "Varaa nyt",
    en: "Book now",
    sv: "Boka nu",
    de: "Jetzt buchen",
    es: "Reservar",
    fr: "Réserver",
    nl: "Boeken"
  };
  const bookNowLabel = bookNowText[currentLang] || bookNowText.fi;

  // All languages open external Moder booking in new tab
  const bookNowHref = currentLang === "fi" 
    ? "https://app.moder.fi/levillenet" 
    : "https://app.moder.fi/levillenet?lang=en";

  const homeHref = routeConfig.home[currentLang];

  return (
    <header className="fixed top-0 left-0 right-0 z-50 glass-card border-b border-border/30">
      <div className="container mx-auto px-3 sm:px-4">
        <div className="flex items-center justify-between gap-3 sm:gap-6 h-16 sm:h-20">
          {/* Logo and Mobile Weather */}
          <div className="flex items-center gap-1.5 sm:gap-4 min-w-0 flex-1 2xl:flex-none">
            <Link to={homeHref} className="flex items-center flex-shrink-0">
              <img 
                src={levilleLogo} 
                alt="Leville.net - Apartments & Villas" 
                width={1417}
                height={591}
                loading="eager"
                decoding="async"
                fetchPriority="high"
                className="h-10 sm:h-16 2xl:h-20 w-auto"
              />
            </Link>
            {/* Mobile Weather Widget - compact */}
            <div className="2xl:hidden min-w-0">
              <WeatherWidget compact />
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden 2xl:flex items-center gap-4 shrink-0 whitespace-nowrap">
            <WeatherWidget />
            <div className="w-px h-5 bg-border/50" />
            <button
              onClick={() => setIsSearchOpen(true)}
              className="p-1.5 text-muted-foreground hover:text-foreground transition-colors"
              aria-label="Search"
              title="Ctrl+K"
            >
              <Search className="w-4 h-4" />
            </button>
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.href}
                className={`text-sm font-medium transition-colors duration-300 tracking-wide ${
                  link.highlight 
                    ? "text-red-500 hover:text-red-400 font-semibold" 
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {link.name}
              </Link>
            ))}
            <LanguageSelector />
            <Button asChild className="bg-primary hover:bg-primary/90 text-primary-foreground font-medium px-6">
              <a 
                href={bookNowHref} 
                target="_blank" 
                rel="noopener noreferrer"
                data-booking-source="header"
              >
                {bookNowLabel}
              </a>
            </Button>
          </nav>

          {/* Mobile Menu Button */}
          <div className="flex items-center gap-1 2xl:hidden flex-shrink-0">
            <button
              onClick={() => setIsSearchOpen(true)}
              className="p-2 text-foreground"
              aria-label="Search"
            >
              <Search className="w-5 h-5" />
            </button>
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="p-2 text-foreground"
              aria-label="Toggle menu"
            >
              {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <nav className="2xl:hidden py-4 sm:py-6 border-t border-border/30 animate-fade-in">
            <div className="flex flex-col gap-4">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  to={link.href}
                  onClick={() => setIsMenuOpen(false)}
                  className={`text-sm font-medium transition-colors py-3 tracking-wide ${
                    link.highlight 
                      ? "text-red-500 hover:text-red-400 font-semibold" 
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {link.name}
                </Link>
              ))}
              <div className="py-2">
                <LanguageSelector />
              </div>
              <Button asChild className="bg-primary hover:bg-primary/90 text-primary-foreground font-medium mt-2">
                <a 
                  href={bookNowHref} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  data-booking-source="header"
                >
                  {bookNowLabel}
                </a>
              </Button>
            </div>
          </nav>
        )}
      </div>
      {searchMounted && (
        <Suspense fallback={null}>
          <SiteSearch open={isSearchOpen} onOpenChange={setIsSearchOpen} />
        </Suspense>
      )}
    </header>
  );
};

export default Header;
