import { ArrowRight, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { motion } from "framer-motion";
import { useLanguage } from "@/lib/LanguageContext";
import heroBg from "@assets/generated_images/family_in_dallas_home.png";

export function Hero() {
  const { t } = useLanguage();

  return (
    <section className="relative min-h-[90vh] flex flex-col justify-center overflow-hidden pt-20">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-r from-white/90 via-white/40 to-transparent z-10" />
        <div className="absolute inset-0 bg-gradient-to-t from-white via-transparent to-transparent z-10" />
        <img
          src={heroBg}
          alt="Family in Dallas Home"
          className="w-full h-full object-cover object-center"
        />
      </div>

      <div className="container mx-auto px-6 relative z-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="max-w-3xl"
        >
          <div className="flex items-center gap-2 mb-6">
            <span className="w-12 h-[1px] bg-accent"></span>
            <span className="text-accent font-semibold tracking-wider text-sm uppercase">
              {t("hero_badge")}
            </span>
          </div>
          
          <h1 className="text-5xl md:text-7xl font-extrabold text-primary leading-[1.1] mb-8 tracking-tight">
            {t("hero_title_1")} <br />
            <span className="text-primary/90">{t("hero_title_2")}</span>
          </h1>
          
          <p className="text-xl md:text-2xl text-primary/70 mb-10 max-w-xl font-light leading-relaxed">
            {t("hero_subtitle")}
          </p>

          <div className="flex flex-col sm:flex-row gap-4 max-w-lg bg-white/80 backdrop-blur-md p-2 rounded-full shadow-xl ring-1 ring-black/5">
            <div className="flex items-center px-4 flex-1">
              <MapPin className="w-5 h-5 text-primary/40 mr-3" />
              <Input 
                type="text" 
                placeholder={t("hero_zip_placeholder")}
                className="border-none shadow-none bg-transparent h-12 text-lg placeholder:text-primary/40 focus-visible:ring-0 px-0"
              />
            </div>
            <Button className="h-14 px-8 rounded-full bg-accent hover:bg-accent/90 text-white text-lg font-medium transition-all hover:scale-105 shrink-0">
              {t("hero_get_started")} <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
