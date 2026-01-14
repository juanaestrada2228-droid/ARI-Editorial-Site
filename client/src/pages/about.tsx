import { motion } from "framer-motion";
import { useLanguage } from "@/lib/LanguageContext";
import { Button } from "@/components/ui/button";
import { ArrowRight, CheckCircle2, Shield, MessageSquare, Lightbulb } from "lucide-react";
import founderImg from "@assets/generated_images/jorge_urrutia_portrait.png";

export default function About() {
  const { language, t } = useLanguage();

  const isEn = language === "en";

  return (
    <div className="pt-24 min-h-screen bg-white">
      {/* Section 1: The Founder */}
      <section className="py-24 lg:py-32 border-b border-gray-50">
        <div className="container mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="aspect-[4/5] rounded-3xl overflow-hidden shadow-2xl">
                <img 
                  src={founderImg} 
                  alt="Jorge Urrutia" 
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute -bottom-8 -right-8 bg-white p-8 rounded-3xl shadow-xl hidden md:block border border-gray-100">
                <p className="text-4xl font-bold text-primary">25+</p>
                <p className="text-sm text-primary/60 uppercase tracking-widest font-semibold">
                  {isEn ? "Years of Experience" : "Años de Experiencia"}
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="space-y-8"
            >
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-accent/5 rounded-full text-accent text-sm font-bold uppercase tracking-wider">
                <Shield className="w-4 h-4" />
                {isEn ? "The Founder" : "El Fundador"}
              </div>
              
              <h1 className="text-4xl md:text-6xl font-extrabold text-primary leading-tight tracking-tight">
                {isEn ? "Our Story. Guided by Experience." : "Nuestra Historia. Guiada por la Experiencia."}
              </h1>

              <div className="space-y-6 text-xl text-primary/70 font-light leading-relaxed">
                <p>
                  {isEn 
                    ? "ARI Insurance Services is an independent insurance agency owned and operated by Jorge Urrutia, a trusted insurance professional with over 25 years of experience in the insurance industry."
                    : "ARI Insurance Services es una agencia de seguros independiente, propiedad y operada por Jorge Urrutia, un asesor de seguros con más de 25 años de experiencia ayudando a familias como la tuya."}
                </p>
              </div>

              <div className="pt-4">
                <div className="flex items-center gap-4">
                  <div className="h-12 w-12 rounded-full bg-accent flex items-center justify-center text-white">
                    <CheckCircle2 className="w-6 h-6" />
                  </div>
                  <div>
                    <p className="font-bold text-primary text-lg">Jorge Urrutia</p>
                    <p className="text-primary/60">Founder & CEO</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Section 2: Our Method */}
      <section className="py-24 lg:py-32 bg-gray-50/50">
        <div className="container mx-auto px-6">
          <div className="max-w-3xl mx-auto text-center mb-20">
            <h2 className="text-3xl md:text-5xl font-bold text-primary mb-6">
              {isEn ? "Our Simple Approach" : "Nuestro Método Simple"}
            </h2>
            <p className="text-xl text-primary/60 font-light">
              {isEn 
                ? "Jorge has helped individuals and families protect what matters most through carefully selected Life, Auto, and Home insurance solutions."
                : "Jorge ha ayudado a individuos y familias a proteger lo que más importa a través de soluciones de seguros de Vida, Auto y Hogar cuidadosamente seleccionadas."}
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              { 
                step: 1, 
                en: "Listen First", 
                es: "Escuchar Primero", 
                icon: <MessageSquare className="w-8 h-8" />,
                descEn: "We understand your unique needs before suggesting any coverage.",
                descEs: "Entendemos sus necesidades únicas antes de sugerir cualquier cobertura."
              },
              { 
                step: 2, 
                en: "Explain Clearly", 
                es: "Explicar Claramente", 
                icon: <Lightbulb className="w-8 h-8" />,
                descEn: "No jargon. Just clear explanations of your options and protection.",
                descEs: "Sin tecnicismos. Solo explicaciones claras de sus opciones y protección."
              },
              { 
                step: 3, 
                en: "Recommend", 
                es: "Recomendar", 
                icon: <CheckCircle2 className="w-8 h-8" />,
                descEn: "Tailored solutions that fit your life and budget perfectly.",
                descEs: "Soluciones a medida que se adaptan perfectamente a su vida y presupuesto."
              },
            ].map((item) => (
              <motion.div
                key={item.step}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: item.step * 0.1 }}
                className="bg-white p-10 rounded-3xl shadow-sm border border-gray-100 text-center"
              >
                <div className="w-16 h-16 bg-accent/10 rounded-2xl flex items-center justify-center text-accent mx-auto mb-6">
                  {item.icon}
                </div>
                <h3 className="text-2xl font-bold text-primary mb-4">
                  {isEn ? item.en : item.es}
                </h3>
                <p className="text-primary/60">
                  {isEn ? item.descEn : item.descEs}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 3: The Independent Advantage */}
      <section className="py-24 lg:py-32">
        <div className="container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="bg-primary p-12 lg:p-20 rounded-[3rem] text-white relative overflow-hidden"
          >
            <div className="relative z-10 grid lg:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="text-3xl md:text-5xl font-bold mb-8">
                  {isEn ? "The Independent Advantage" : "La Ventaja Independiente"}
                </h2>
                <p className="text-xl text-white/80 font-light leading-relaxed mb-8">
                  {isEn 
                    ? "As an independent agency, we work with multiple carriers to find the best balance of coverage and value without being tied to just one company."
                    : "Como agencia independiente, trabajamos con varias compañías de seguros reconocidas, lo que nos permite comparar opciones y encontrar la mejor combinación entre protección y precio."}
                </p>
                <Button className="bg-accent hover:bg-accent/90 text-white rounded-full px-8 h-14 text-lg font-bold">
                  {isEn ? "Talk to an Agent Today" : "Habla con un agente hoy"}
                  <ArrowRight className="ml-2 w-5 h-5" />
                </Button>
              </div>
              <div className="grid grid-cols-2 gap-4">
                {[1, 2, 3, 4].map((i) => (
                  <div key={i} className="aspect-square bg-white/5 rounded-2xl flex items-center justify-center backdrop-blur-sm border border-white/10">
                    <Shield className="w-12 h-12 text-accent/50" />
                  </div>
                ))}
              </div>
            </div>
            {/* Abstract Background Element */}
            <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/2 w-[500px] h-[500px] bg-accent/20 rounded-full blur-[120px]" />
          </motion.div>
        </div>
      </section>

      {/* Section 4: Personal Touch */}
      <section className="py-24 lg:py-32 bg-gray-50/30">
        <div className="container mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-4xl mx-auto"
          >
            <h2 className="text-4xl md:text-6xl font-bold text-primary mb-12 leading-tight">
              {isEn 
                ? "At ARI Insurance Services, you’re not just another policy number—you’re working directly with someone who takes your protection seriously."
                : "En ARI Insurance Services, usted no es solo otro número de póliza: está trabajando directamente con alguien que se toma su protección en serio."}
            </h2>
            <Button className="bg-accent hover:bg-accent/90 text-white rounded-full px-12 h-16 text-xl font-bold transition-transform hover:scale-105">
              {isEn ? "Talk to an Agent Today" : "Habla con un agente hoy"}
            </Button>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
