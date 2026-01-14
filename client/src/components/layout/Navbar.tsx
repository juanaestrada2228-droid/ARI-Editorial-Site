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
    <nav className="fixed top-0 w-full z-50">
      {/* Top Bar */}
      <div className="bg-[#930018] text-white py-1.5 px-6">
        <div className="container mx-auto flex justify-between items-center">
          <div className="flex gap-4">
            {/* Social Icons removed as requested */}
          </div>
          <div className="text-sm font-medium">
            {t("contact_call_us")}: (213) 386-6560
          </div>
        </div>
      </div>

      {/* Main Navbar */}
      <div className="bg-[#F2F2F2] border-b border-gray-200 transition-all duration-300">
        <div className="container mx-auto px-6 h-20 flex items-center justify-between">
          {/* Logo */}
          <Link href="/">
            <a className="flex items-center">
              <img src={Untitled__1920_x_800_px___1_} alt="ARI Insurance Services LLC" className="h-14 w-auto object-contain" />
            </a>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center gap-10">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-[13px] font-bold text-[#444444] hover:text-[#930018] uppercase tracking-wider transition-colors"
              >
                {link.name}
              </a>
            ))}
            
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setLanguage(language === "en" ? "es" : "en")}
              className="flex items-center gap-2 text-[#444444] hover:text-[#930018] transition-colors p-0 h-auto"
            >
              <Globe className="w-4 h-4" />
              <span className="font-bold uppercase text-[13px]">{language === "en" ? "ES" : "EN"}</span>
            </Button>
          </div>

          {/* Mobile Menu Trigger */}
          <div className="lg:hidden flex items-center gap-4">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setLanguage(language === "en" ? "es" : "en")}
              className="flex items-center gap-2 text-[#444444]"
            >
              <Globe className="w-4 h-4" />
              <span className="text-xs uppercase font-bold">{language === "en" ? "ES" : "EN"}</span>
            </Button>
            <Sheet open={isOpen} onOpenChange={setIsOpen}>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon">
                  <Menu className="w-6 h-6 text-[#444444]" />
                </Button>
              </SheetTrigger>
              <SheetContent side="right">
                <div className="flex flex-col gap-6 mt-10">
                  {navLinks.map((link) => (
                    <a
                      key={link.name}
                      href={link.href}
                      className="text-lg font-bold text-[#444444] uppercase tracking-wider"
                      onClick={() => setIsOpen(false)}
                    >
                      {link.name}
                    </a>
                  ))}
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </nav>
  );
}
