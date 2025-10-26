import { useState } from "react";
import { useLocation } from "wouter";
import { Menu, X, Globe } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import { Facebook, Instagram } from "lucide-react";

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [location, navigate] = useLocation();
  const { language, setLanguage, t } = useLanguage();

  const navItems = [
    { label: t("nav.home"), href: "/" },
    { label: t("nav.products"), href: "/products" },
    { label: t("nav.sleepQuiz"), href: "/sleep-quiz" },
    { label: t("nav.about"), href: "/about" },
    { label: t("nav.contact"), href: "/contact" },
    { label: t("nav.faq"), href: "/faq" },
  ];

  const isActive = (href: string) => location === href;

  const handleNavClick = (href: string) => {
    navigate(href);
    setIsMenuOpen(false);
  };

  return (
    <header className="bg-white border-b border-border sticky top-0 z-50">
      <div className="container mx-auto px-4 py-4 flex items-center justify-between">
        {/* Logo */}
        <button
          onClick={() => handleNavClick("/")}
          className="text-2xl font-bold text-foreground hover:opacity-80 transition-opacity"
        >
          BB PILLOW
        </button>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-8">
          {navItems.map((item) => (
            <button
              key={item.href}
              onClick={() => handleNavClick(item.href)}
              className={`text-sm font-medium transition-colors ${
                isActive(item.href)
                  ? "text-foreground border-b-2 border-foreground"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              {item.label}
            </button>
          ))}
        </nav>

        {/* Right Actions */}
        <div className="flex items-center gap-4">
          {/* Language Toggle */}
          <button
            onClick={() => setLanguage(language === "en" ? "th" : "en")}
            className="flex items-center gap-2 px-3 py-2 rounded hover:bg-secondary transition-colors text-sm font-medium text-foreground"
            title="Toggle language"
          >
            <Globe className="w-4 h-4" />
            <span>{language.toUpperCase()}</span>
          </button>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden p-2 hover:bg-secondary rounded transition-colors"
            aria-label="Toggle menu"
          >
            {isMenuOpen ? (
              <X className="w-6 h-6 text-foreground" />
            ) : (
              <Menu className="w-6 h-6 text-foreground" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Sidebar */}
      {isMenuOpen && (
        <div className="md:hidden bg-white border-t border-border">
          <nav className="container mx-auto px-4 py-4 space-y-3">
            {navItems.map((item) => (
              <button
                key={item.href}
                onClick={() => handleNavClick(item.href)}
                className={`block w-full text-left px-4 py-2 rounded transition-colors ${
                  isActive(item.href)
                    ? "bg-foreground text-white font-medium"
                    : "text-foreground hover:bg-secondary"
                }`}
              >
                {item.label}
              </button>
            ))}

            {/* Follow Us Section */}
            <div className="pt-4 border-t border-border mt-4">
              <p className="text-sm font-semibold text-foreground mb-3 px-4">
                {t("footer.followUs")}
              </p>
              <div className="flex gap-4 px-4">
                <a
                  href="https://facebook.com/bbpillows"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 hover:bg-secondary rounded transition-colors"
                  aria-label="Facebook"
                >
                  <Facebook className="w-5 h-5 text-foreground" />
                </a>
                <a
                  href="https://instagram.com/bbpillows"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 hover:bg-secondary rounded transition-colors"
                  aria-label="Instagram"
                >
                  <Instagram className="w-5 h-5 text-foreground" />
                </a>
              </div>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}

