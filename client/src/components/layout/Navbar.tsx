import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Menu, Phone, Globe } from "lucide-react";
import { useState } from "react";
import { Link } from "wouter";
import { useLanguage } from "@/lib/LanguageContext";

import logo from "@assets/Untitled_design_(31)_1767312182433.png";

import Untitled__1920_x_800_px___1_ from "@assets/Untitled (1920 x 800 px) (1).png";

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const { language, setLanguage, t } = useLanguage();

  const navLinks = [
    { name: t("nav_home"), href: "/" },
    { name: t("nav_about"), href: "/about" },
    { name: t("nav_personal"), href: "/#services" },
    { name: t("nav_contact"), href: "/#contact" },
    { name: t("nav_blog"), href: "/#blog" },
  ];

  return (
    <nav className="fixed top-0 w-full z-50 transition-all duration-300 bg-white/80 backdrop-blur-md border-b border-white/20">
      <div className="container mx-auto px-6 h-24 flex items-center justify-between">
        {/* Logo */}
        <Link href="/">
          <a className="flex items-center">
            <img src={Untitled__1920_x_800_px___1_} alt="ARI Insurance Services LLC" className="h-16 w-auto object-contain" />
          </a>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden lg:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="text-sm font-medium text-primary/80 hover:text-primary transition-colors"
            >
              {link.name}
            </a>
          ))}
        </div>

        {/* CTA & Language */}
        <div className="hidden md:flex items-center gap-6">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setLanguage(language === "en" ? "es" : "en")}
            className="flex items-center gap-2 text-primary/70 hover:text-primary transition-colors"
          >
            <Globe className="w-4 h-4" />
            <span className="font-semibold uppercase text-xs">{language === "en" ? "Español" : "English"}</span>
          </Button>

          <a href="tel:+12133866560" className="flex items-center gap-2 text-primary font-medium text-sm hover:opacity-80">
            <Phone className="w-4 h-4" />
            (213) 386-6560
          </a>
          <Button className="bg-accent hover:bg-accent/90 text-white rounded-full px-6 font-semibold shadow-lg shadow-accent/20 transition-all hover:scale-105">
            {t("nav_quote")}
          </Button>
        </div>

        {/* Mobile Nav */}
        <div className="flex items-center gap-4 lg:hidden">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setLanguage(language === "en" ? "es" : "en")}
            className="flex items-center gap-2"
          >
            <Globe className="w-4 h-4" />
            <span className="text-xs uppercase font-bold">{language === "en" ? "ES" : "EN"}</span>
          </Button>
          <Sheet open={isOpen} onOpenChange={setIsOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon">
                <Menu className="w-6 h-6 text-primary" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[300px] sm:w-[400px]">
              <div className="flex flex-col gap-8 mt-10">
                {navLinks.map((link) => (
                  <a
                    key={link.name}
                    href={link.href}
                    className="text-lg font-medium text-primary hover:text-accent transition-colors"
                    onClick={() => setIsOpen(false)}
                  >
                    {link.name}
                  </a>
                ))}
                <Button className="bg-accent hover:bg-accent/90 text-white rounded-full w-full">
                  {t("nav_quote")}
                </Button>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </nav>
  );
}
