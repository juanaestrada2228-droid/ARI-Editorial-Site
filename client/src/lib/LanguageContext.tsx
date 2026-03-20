import { createContext, useContext, useState, ReactNode } from "react";

type Language = "en" | "es";

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const translations = {
  en: {
    nav_home: "Home",
    nav_personal: "Services",
    nav_contact: "Contact",
    nav_blog: "Blog",
    nav_quote: "Get a Free Quote",
    nav_about: "About Us",
    hero_badge: "Dallas, TX Insurance Services",
    hero_title_1: "More than a policy.",
    hero_title_2: "Peace of mind.",
    hero_subtitle: "ARI Insurance is dedicated to helping families protect what matters most—making insurance personal, clear, and stress-free.",
    hero_zip_placeholder: "Enter ZIP Code",
    hero_get_started: "Talk to an Agent Today",
    product_title: "Comprehensive coverage for every stage of life",
    product_subtitle: "Your lifestyle is unique, and your insurance should be too. From your home and family to your business, we offer personalized solutions backed by local insight.",
    learn_more: "Learn More",
    cat_home_title: "Homeowners",
    cat_home_desc: "Protect your sanctuary with comprehensive coverage designed for modern living.",
    cat_life_title: "Life Insurance",
    cat_life_desc: "Plan for the future with confidence. Secure a life insurance policy that helps protect what matters most.",
    cat_renters_title: "Renters",
    cat_renters_desc: "Safeguard your personal belongings and lifestyle within your leased space.",
    cat_auto_title: "Vehicles & Marine",
    cat_auto_desc: "Get reliable coverage that keeps you moving with confidence.",
    social_badge: "Social Proof",
    social_title: "We love hearing from our families.",
    social_subtitle: "See what our customers are saying about their interactions with us. Our dedication to showing you only genuine, truthful, and comprehensive evaluations.",
    rating_suffix: "out of 5 stars",
    contact_title: "Contact Us Today",
    contact_spanish: "Se Habla Español!",
    contact_required: "* Indicates required field",
    contact_name: "Name",
    contact_first: "First",
    contact_last: "Last",
    contact_email: "Email",
    contact_comment: "Comment",
    contact_send: "SEND MESSAGE",
    contact_call: "CALL US NOW",
    contact_call_us: "Contact Us",
    contact_directions: "DIRECTIONS",
    contact_mailing: "Mailing Address:",
    contact_hours: "Agency Hours:",
    footer_desc: "Providing premium insurance solutions for families and businesses in Dallas, Texas. Trust, integrity, and personalized care.",
    footer_products: "Products",
    footer_company: "Company",
    footer_connect: "Connect",
    footer_rights: "All rights reserved.",
    footer_license: "Business License number:",
    dedicated_title: "ARI Insurance is dedicated to helping families protect what matters most. From life insurance that safeguards your loved ones, to auto and home coverage that protects your everyday life, we make insurance personal, clear, and stress-free.",
    dedicated_peace: "Because your family deserves more than just a policy—they deserve peace of mind.",
    dedicated_cta: "Talk to an Agent Today"
  },
  es: {
    nav_home: "Inicio",
    nav_personal: "Servicios",
    nav_contact: "Contacto",
    nav_blog: "Blog",
    nav_quote: "Obtener Cotización Gratis",
    nav_about: "Sobre Nosotros",
    hero_badge: "Servicios de Seguros en Dallas, TX",
    hero_title_1: "Tu familia merece",
    hero_title_2: "tranquilidad.",
    hero_subtitle: "Nos dedicamos a proteger lo que más importa. Desde seguros de vida hasta cobertura de auto y hogar, hacemos que proteger tu día a día sea sencillo.",
    hero_zip_placeholder: "Ingrese Código Postal",
    hero_get_started: "Consulta con un experto",
    product_title: "Cobertura integral para cada etapa de la vida",
    product_subtitle: "Su estilo de vida es único, y su seguro también debería serlo. Desde su hogar y familia hasta su negocio, ofrecemos soluciones personalizadas respaldadas por conocimiento local.",
    learn_more: "Saber Más",
    cat_home_title: "Propietarios",
    cat_home_desc: "Proteja su santuario con una cobertura integral diseñada para la vida moderna.",
    cat_life_title: "Seguro de Vida",
    cat_life_desc: "Planifique el futuro con confianza. Asegure una póliza de seguro de vida que ayude a proteger lo que más importa.",
    cat_renters_title: "Inquilinos",
    cat_renters_desc: "Proteja sus pertenencias personales y su estilo de vida dentro de su espacio alquilado.",
    cat_auto_title: "Vehículos y Marina",
    cat_auto_desc: "Obtenga una cobertura confiable que lo mantenga en movimiento con confianza.",
    social_badge: "Prueba Social",
    social_title: "Nos encanta saber de nuestras familias.",
    social_subtitle: "Vea lo que dicen nuestros clientes sobre sus interacciones con nosotros. Nuestra dedicación a mostrarle solo evaluaciones genuinas, veraces y completas.",
    rating_suffix: "de 5 estrellas",
    contact_title: "Contáctenos Hoy",
    contact_spanish: "¡Se Habla Español!",
    contact_required: "* Indica campo obligatorio",
    contact_name: "Nombre",
    contact_first: "Nombre",
    contact_last: "Apellido",
    contact_email: "Correo electrónico",
    contact_comment: "Comentario",
    contact_send: "ENVIAR MENSAJE",
    contact_call: "LLÁMENOS AHORA",
    contact_call_us: "Contáctenos",
    contact_directions: "DIRECCIONES",
    contact_mailing: "Dirección postal:",
    contact_hours: "Horario de la Agencia:",
    footer_desc: "Brindando soluciones de seguros de primera calidad para familias y empresas en Dallas, Texas. Confianza, integridad y atención personalizada.",
    footer_products: "Productos",
    footer_company: "Empresa",
    footer_connect: "Conectar",
    footer_rights: "Todos los derechos reservados.",
    footer_license: "Número de licencia comercial:",
    dedicated_title: "En ARI Insurance nos dedicamos a ayudar a las familias a proteger lo que más importa. Desde seguros de vida para cuidar a los tuyos, hasta seguros de auto y hogar para proteger tu día a día, hacemos que el seguro sea claro, sencillo y sin estrés.",
    dedicated_peace: "Porque tu familia merece más que una póliza: merece tranquilidad.",
    dedicated_cta: "Habla con un agente hoy"
  }
};

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

function detectInitialLanguage(): Language {
  const saved = localStorage.getItem("ari_language");
  if (saved === "en" || saved === "es") return saved;
  const browser = navigator.language || "";
  return browser.toLowerCase().startsWith("es") ? "es" : "en";
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguageState] = useState<Language>(detectInitialLanguage);

  const setLanguage = (lang: Language) => {
    localStorage.setItem("ari_language", lang);
    setLanguageState(lang);
  };

  const t = (key: string) => {
    return translations[language][key as keyof typeof translations["en"]] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  return context;
}
