import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";
import { motion } from "framer-motion";
import { Phone, Mail, MapPin, Shield, Lock, Loader2 } from "lucide-react";
import { useLanguage } from "@/lib/LanguageContext";

export function Contact() {
  const { language } = useLanguage();
  const isEn = language === "en";
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    first_name: "",
    last_name: "",
    email: "",
    opt_out: false
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    try {
      await fetch("https://script.google.com/macros/s/AKfycbx8-khsUqHfoO5McY1U05H3D-lIBvE7RsdIFNuf1Ba7UGF634MbtHZvKC2kBEbJzYxu/exec", {
        method: "POST",
        mode: "no-cors",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          first_name: formData.first_name,
          last_name: formData.last_name,
          email: formData.email,
          marketing_consent: formData.opt_out ? true : false
        }),
      });

      window.open("https://calendar.app.google/22sg9MK8UexEBpfL9", "_blank");
      setFormData({ first_name: "", last_name: "", email: "", opt_out: false });
    } catch (error) {
      console.error("Error submitting form:", error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="relative">
      {/* Navy Blue Header with City Skyline */}
      <div className="bg-[#1D428A] py-16 relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1545194445-dddb8f4487c6?w=1920')] bg-cover bg-center opacity-20" />
        <div className="container mx-auto px-6 relative z-10 text-center">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            data-testid="text-contact-title"
            className="text-4xl md:text-5xl font-bold text-white mb-3"
          >
            {isEn ? "Contact Us Today" : "Contáctenos Hoy"}
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            data-testid="text-contact-spanish"
            className="text-xl font-semibold text-[#C82333]"
          >
            {isEn ? "Se Habla Español!" : "¡Se Habla Español!"}
          </motion.p>
        </div>
      </div>
      {/* Cards Section */}
      <div className="bg-[#E8EDF3] py-12">
        <div className="container mx-auto px-6 max-w-7xl">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            
            {/* Column 1: Make an Appointment Form */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-white rounded-[3rem] overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-300 hover:-translate-y-1 lg:row-span-2"
            >
              <div className="bg-[#0F2A5C] py-4 px-8 rounded-t-[3rem]">
                <h3 data-testid="text-form-title" className="text-lg font-bold text-white uppercase tracking-wide text-center">
                  {isEn ? "Make an Appointment" : "Hacer una Cita"}
                </h3>
              </div>
              <div className="h-1 bg-[#C82333]/60" />
              
              <div className="p-8 flex flex-col justify-center items-center text-center bg-[#c8d7f7]">
                <p className="text-sm text-gray-600 mb-6 max-w-xs">
                  {isEn 
                    ? <><span className="font-bold">Pricing questions? Doubts you may have?</span> Feel free to ask! Let's find <span className="text-[#C82333] font-semibold">the best choice</span> to keep you <span className="text-[#C82333] font-semibold">safe and secure</span>.</>
                    : <><span className="font-bold">¿Preguntas sobre precios? ¿Dudas que pueda tener?</span> ¡No dude en preguntar! Encontremos <span className="text-[#C82333] font-semibold">la mejor opción</span> para mantenerlo <span className="text-[#C82333] font-semibold">seguro y protegido</span>.</>}
                </p>
                <form onSubmit={handleSubmit} className="space-y-4 w-full">
                  <div className="grid grid-cols-2 gap-4">
                    <Input 
                      required
                      data-testid="input-first-name"
                      value={formData.first_name}
                      onChange={(e) => setFormData({ ...formData, first_name: e.target.value })}
                      placeholder={isEn ? "First Name *" : "Nombre *"}
                      className="h-12 bg-gray-50 border-gray-200 focus:border-[#1D428A] rounded-xl"
                    />
                    <Input 
                      required
                      data-testid="input-last-name"
                      value={formData.last_name}
                      onChange={(e) => setFormData({ ...formData, last_name: e.target.value })}
                      placeholder={isEn ? "Last Name *" : "Apellido *"}
                      className="h-12 bg-gray-50 border-gray-200 focus:border-[#1D428A] rounded-xl"
                    />
                  </div>
                  
                  <Input 
                    required
                    data-testid="input-email"
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder={isEn ? "Email Address *" : "Correo Electrónico *"}
                    className="h-12 bg-gray-50 border-gray-200 focus:border-[#1D428A] rounded-xl"
                  />
                  
                  <div className="flex items-start gap-3 py-2">
                    <Checkbox
                      id="marketing-opt-out"
                      checked={formData.opt_out}
                      onCheckedChange={(checked) => setFormData({ ...formData, opt_out: !!checked })}
                      className="mt-1 border-gray-300 data-[state=checked]:bg-[#C82333] data-[state=checked]:border-[#C82333]"
                    />
                    <label htmlFor="marketing-opt-out" className="text-xs text-gray-500 leading-relaxed cursor-pointer">
                      {isEn 
                        ? "I don't want to receive emails about ARI Insurance and related blogs updates, marketing best practices, and promotions from ARI Insurance. By not checking the box, I agree to be opted in by default."
                        : "No quiero recibir correos sobre ARI Insurance, actualizaciones de blogs, mejores prácticas de marketing y promociones de ARI Insurance. Al no marcar la casilla, acepto estar incluido por defecto."}
                    </label>
                  </div>
                  
                  <Button 
                    disabled={isSubmitting}
                    data-testid="button-schedule-call"
                    type="submit"
                    className="w-full h-14 bg-[#C82333] hover:bg-[#a91d2a] text-white font-bold rounded-full text-lg transition-all hover:scale-[1.02]"
                  >
                    {isSubmitting ? (
                      <span className="flex items-center gap-2">
                        <Loader2 className="w-5 h-5 animate-spin" />
                        {isEn ? "Sending..." : "Enviando..."}
                      </span>
                    ) : (
                      isEn ? "Schedule Call" : "Programar Llamada"
                    )}
                  </Button>

                  <div className="flex items-center justify-center gap-2 pt-2">
                    <Lock className="w-4 h-4 text-[#1D428A]" />
                    <span className="text-sm text-gray-500">
                      {isEn ? "Your information is secure." : "Tu información está segura."}
                    </span>
                  </div>
                </form>
              </div>
            </motion.div>

            {/* Column 2: Contact Information */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="bg-white rounded-[3rem] overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-300 hover:-translate-y-1"
            >
              <div className="bg-[#0F2A5C] py-4 px-8 rounded-t-[3rem]">
                <h3 data-testid="text-info-title" className="text-lg font-bold text-white uppercase tracking-wide text-center">
                  {isEn ? "Contact Information" : "Información de Contacto"}
                </h3>
              </div>
              
              <div className="p-8">
                <div className="space-y-5">
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-full bg-[#1D428A]/10 flex items-center justify-center shrink-0">
                      <Phone className="w-5 h-5 text-[#1D428A]" />
                    </div>
                    <div>
                      <p data-testid="text-phone-number" className="font-semibold text-[#1D428A]">(213) 386-6560</p>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-full bg-[#1D428A]/10 flex items-center justify-center shrink-0">
                      <MapPin className="w-5 h-5 text-[#1D428A]" />
                    </div>
                    <div>
                      <p data-testid="text-address" className="font-semibold text-[#1D428A]">1425 N McAan Blvd, Elgin, IL</p>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-full bg-[#1D428A]/10 flex items-center justify-center shrink-0">
                      <Mail className="w-5 h-5 text-[#1D428A]" />
                    </div>
                    <div>
                      <p data-testid="text-email" className="font-semibold text-[#1D428A]">office@steponetrans.com</p>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Column 3: Safe & Regulated */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="bg-white rounded-[3rem] overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-300 hover:-translate-y-1"
            >
              <div className="bg-[#0F2A5C] py-4 px-8 rounded-t-[3rem] flex items-center justify-center gap-3">
                <Shield className="w-5 h-5 text-white" />
                <h3 data-testid="text-regulated-title" className="text-lg font-bold text-white uppercase tracking-wide">
                  {isEn ? "Safe & Regulated" : "Seguro y Regulado"}
                </h3>
              </div>
              
              <div className="p-8">
                <p className="text-gray-600 leading-relaxed">
                  {isEn 
                    ? "ARI Insurance operates legally, complies with heavy industry regulations, and ensures consumer trust."
                    : "ARI Insurance opera legalmente, cumple con las regulaciones de la industria y garantiza la confianza del consumidor."}
                </p>
                <p className="mt-4 text-gray-700">
                  <span className="font-bold text-[#1D428A]">
                    {isEn ? "Active Business License (0D04056)" : "Licencia Comercial Activa (0D04056)"}
                  </span>{" "}
                  {isEn ? "backs every policy we provide." : "respalda cada póliza que proporcionamos."}
                </p>
              </div>
            </motion.div>

            {/* Map - Spans 2 columns */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              className="lg:col-span-2 rounded-[3rem] overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-300"
            >
              <iframe
                data-testid="map-dallas"
                width="100%"
                height="300"
                style={{ border: 0 }}
                loading="lazy"
                allowFullScreen
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d107292.05943825945!2d-96.89626490000001!3d32.7766642!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x864e9938dbfdf2b3%3A0x66184293f7737e41!2sDallas%2C%20TX!5e0!3m2!1sen!2sus!4v1709238473849!5m2!1sen!2sus"
              ></iframe>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
