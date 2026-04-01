import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Menu, Phone, Globe, ChevronDown } from "lucide-react";
import { useState } from "react";
import { Link } from "wouter";
import { useLanguage } from "@/lib/LanguageContext";
import { AppointmentModal } from "@/components/AppointmentModal";


import Untitled__1920_x_800_px___1_ from "@assets/Untitled (1920 x 800 px) (1).png";

import Untitled__1920_x_800_px___2_ from "@assets/Untitled (1920 x 800 px) (2).png";

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const { language, setLanguage, t } = useLanguage();
  const isEn = language === "en";

  const handleMobileHashLink = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    if (href.includes('#')) {
      e.preventDefault();
      setIsOpen(false);
      const [path, hash] = href.split('#');
      setTimeout(() => {
        const isSamePage =
          path === '' ||
          path === '/' ||
          window.location.pathname === path ||
          (path === '' && window.location.pathname === '/');
        if (isSamePage) {
          const el = document.getElementById(hash);
          if (el) {
            el.scrollIntoView({ behavior: 'smooth' });
            return;
          }
        }
        window.location.href = href;
      }, 320);
    } else {
      setIsOpen(false);
    }
  };

  const navLinks = [
    { name: t("nav_home"), href: "/" },
    { name: t("nav_about"), href: "/about" },
    { name: t("nav_personal"), href: "/services", hasDropdown: true },
    { name: t("nav_contact"), href: "/#contact" },
    { name: t("nav_blog"), href: "/blog" },
  ];

  const serviceDropdownLinks = [
    { name: isEn ? "Auto Insurance" : "Seguro de Auto", href: "/services#auto-card" },
    { name: isEn ? "Home Insurance" : "Seguro de Hogar", href: "/services#home-card" },
    { name: isEn ? "Renters Insurance" : "Seguro para Inquilinos", href: "/services#renters-card" },
    { name: isEn ? "Life Insurance" : "Seguro de Vida", href: "/life-insurance" },
  ];

  return (
    <>
    <nav className="fixed top-0 w-full z-50">
      <div className="text-white py-2 px-6 bg-[#c82333]">
        <div className="container mx-auto flex justify-between items-center">
          <div className="text-sm">
            {language === "en" ? <>Serving families across<br className="sm:hidden" /> Dallas-Fort Worth</> : <>Sirviendo a familias en<br className="sm:hidden" /> Dallas-Fort Worth</>}
          </div>
          <a href="tel:+14699514145" data-testid="text-phone" className="text-sm font-medium flex items-center gap-2 hover:text-white/80 transition-colors">
            <Phone className="w-4 h-4" />
            (469) 951-4145
          </a>
        </div>
      </div>
      <div className="bg-white/90 backdrop-blur-md border-b border-gray-100 transition-all duration-300 shadow-sm">
        <div className="container mx-auto px-6 h-24 flex items-center justify-between">
          <Link href="/" className="flex items-center">
            <img src={Untitled__1920_x_800_px___2_} alt="ARI Insurance Services LLC" className="h-20 w-auto object-contain" />
          </Link>

          <div className="hidden lg:flex items-center gap-8">
            {navLinks.map((link, index) => (
              link.hasDropdown ? (
                <div
                  key={link.name}
                  className="relative group"
                  onMouseEnter={() => setServicesOpen(true)}
                  onMouseLeave={() => setServicesOpen(false)}
                >
                  <a
                    href={link.href}
                    data-testid={`link-nav-${index}`}
                    className="text-sm font-semibold text-[#1D428A] hover:text-[#C82333] uppercase tracking-wide transition-colors flex items-center gap-1"
                  >
                    {link.name}
                    <ChevronDown className={`w-4 h-4 transition-transform duration-200 ${servicesOpen ? "rotate-180" : ""}`} />
                  </a>
                  <div className={`absolute top-full left-0 pt-2 transition-all duration-200 ${servicesOpen ? "opacity-100 visible translate-y-0" : "opacity-0 invisible -translate-y-2"}`}>
                    <div className="bg-white rounded-2xl shadow-xl border border-gray-100 py-3 min-w-[220px]">
                      {serviceDropdownLinks.map((dropLink, i) => (
                        <a
                          key={i}
                          href={dropLink.href}
                          data-testid={`link-service-${i}`}
                          className="block px-6 py-3 text-sm font-medium text-[#1D428A] hover:bg-[#E8F4FC] hover:text-[#C82333] transition-colors"
                        >
                          {dropLink.name}
                        </a>
                      ))}
                    </div>
                  </div>
                </div>
              ) : (
                <a
                  key={link.name}
                  href={link.href}
                  data-testid={`link-nav-${index}`}
                  className="text-sm font-semibold text-[#1D428A] hover:text-[#C82333] uppercase tracking-wide transition-colors"
                >
                  {link.name}
                </a>
              )
            ))}
          </div>

          <div className="hidden lg:flex items-center gap-4">
            <Button
              variant="ghost"
              size="sm"
              data-testid="button-language-toggle"
              onClick={() => setLanguage(language === "en" ? "es" : "en")}
              className="flex items-center gap-2 text-[#1D428A] hover:text-[#C82333] transition-colors"
            >
              <Globe className="w-4 h-4" />
              <span className="font-bold text-xs">{language === "en" ? "Spanish" : "English"}</span>
            </Button>
            
            <Button
              onClick={() => setIsModalOpen(true)}
              data-testid="button-get-quote"
              className="bg-[#C82333] hover:bg-[#a91d2a] text-white rounded-full px-6 font-semibold shadow-lg shadow-[#C82333]/20 transition-all hover:scale-105"
            >
              {t("nav_quote")}
            </Button>
          </div>

          <div className="lg:hidden flex items-center gap-4">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setLanguage(language === "en" ? "es" : "en")}
              className="flex items-center gap-2 text-[#1D428A]"
            >
              <Globe className="w-4 h-4" />
              <span className="text-xs uppercase font-bold">{language === "en" ? "Spanish" : "English"}</span>
            </Button>
            <Sheet open={isOpen} onOpenChange={setIsOpen}>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon" className="w-12 h-12">
                  <Menu className="w-8 h-8 text-[#1D428A] stroke-[2.5]" />
                </Button>
              </SheetTrigger>
              <SheetContent side="right">
                <div className="flex flex-col gap-6 mt-10">
                  {navLinks.map((link) => (
                    link.hasDropdown ? (
                      <div key={link.name} className="flex flex-col gap-3">
                        <a
                          href={link.href}
                          className="text-lg font-bold text-[#1D428A] uppercase tracking-wider hover:text-[#C82333] transition-colors"
                          onClick={(e) => handleMobileHashLink(e, link.href)}
                        >
                          {link.name}
                        </a>
                        <div className="pl-4 flex flex-col gap-2 border-l-2 border-[#C82333]/30">
                          {serviceDropdownLinks.map((dropLink, i) => (
                            <a
                              key={i}
                              href={dropLink.href}
                              className="text-sm font-medium text-[#1D428A]/80 hover:text-[#C82333] transition-colors"
                              onClick={(e) => handleMobileHashLink(e, dropLink.href)}
                            >
                              {dropLink.name}
                            </a>
                          ))}
                        </div>
                      </div>
                    ) : (
                      <a
                        key={link.name}
                        href={link.href}
                        className="text-lg font-bold text-[#1D428A] uppercase tracking-wider hover:text-[#C82333] transition-colors"
                        onClick={(e) => handleMobileHashLink(e, link.href)}
                      >
                        {link.name}
                      </a>
                    )
                  ))}
                  <Button
                    onClick={() => { setIsOpen(false); setIsModalOpen(true); }}
                    className="bg-[#C82333] hover:bg-[#a91d2a] text-white rounded-full w-full"
                  >
                    {t("nav_quote")}
                  </Button>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </nav>
    <AppointmentModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </>
  );
}
