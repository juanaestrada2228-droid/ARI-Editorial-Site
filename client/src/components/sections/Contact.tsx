import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";
import { motion } from "framer-motion";
import { Phone, Mail, Shield, Lock, Loader2, CheckCircle, Calendar } from "lucide-react";
import { useLanguage } from "@/lib/LanguageContext";

export function Contact() {
  const { language } = useLanguage();
  const isEn = language === "en";
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [formData, setFormData] = useState({
    first_name: "",
    last_name: "",
    email: "",
    phone: "",
    opt_out: false
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    try {
      await fetch("https://script.google.com/macros/s/AKfycbzs2u70KUQ_RghCZxqMKQmFoZ1dtQtKbO2-6kkKnK9Nf9-72tZWpR67MxnV3Jd1q_6P/exec", {
        method: "POST",
        mode: "no-cors",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          first_name: formData.first_name,
          last_name: formData.last_name,
          email: formData.email,
          phone: formData.phone,
          marketing_consent: formData.opt_out ? false : true
        }),
      });

      setIsSuccess(true);
      window.open("https://calendar.app.google/22sg9MK8UexEBpfL9", "_blank");
    } catch (error) {
      console.error("Error submitting form:", error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" data-testid="contact-section" className="relative">
      <div className="bg-[#1D428A] py-16 relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1545194445-dddb8f4487c6?w=1920')] bg-cover bg-center opacity-20" />
        <div className="container mx-auto px-6 relative z-10 text-center">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            data-testid="text-contact-title"
            className="text-4xl md:text-5xl font-bold text-white mb-6"
          >
            {isEn ? "Contact Us Today" : "Contáctenos Hoy"}
          </motion.h2>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="flex justify-center"
          >
            <button
              data-testid="button-se-habla"
              className="bg-[#C82333] text-white font-bold text-lg px-10 py-3 rounded-[3rem] hover:bg-[#a91d2a] transition-colors"
            >
              {isEn ? "Se Habla Español!" : "¡Se Habla Español!"}
            </button>
          </motion.div>
        </div>
      </div>
      <div className="bg-[#E8EDF3] py-12">
        <div className="container mx-auto px-6 max-w-7xl">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center text-gray-600 mb-10 max-w-xl mx-auto text-[19px]"
          >
            {isEn
              ? <><span className="font-bold">Pricing questions? Doubts you may have?</span> Feel free to ask! Let's find <span className="text-[#C82333] font-semibold">the best choice</span> to keep you <span className="text-[#C82333] font-semibold">safe and secure</span>.</>
              : <><span className="font-bold">¿Preguntas sobre precios? ¿Dudas que pueda tener?</span> ¡No dude en preguntar! Encontremos <span className="text-[#C82333] font-semibold">la mejor opción</span> para mantenerlo <span className="text-[#C82333] font-semibold">seguro y protegido</span>.</>}
          </motion.p>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
            
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-white rounded-[3rem] overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-300 hover:-translate-y-1 flex flex-col"
            >
              <div className="bg-[#0F2A5C] py-4 px-8 rounded-t-[3rem]">
                <h3 data-testid="text-form-title" className="text-lg font-bold text-white uppercase tracking-wide text-center">
                  {isEn ? "Make an Appointment" : "Hacer una Cita"}
                </h3>
              </div>
              <div className="h-1 bg-[#C82333]/60" />
              
              <div className="p-10 flex flex-col justify-between items-center flex-1 bg-[#c8d7f7]">
                {isSuccess ? (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.5, ease: "easeOut" }}
                    className="py-8 flex flex-col items-center gap-4 w-full"
                  >
                    <div className="w-20 h-20 rounded-full bg-green-100 flex items-center justify-center">
                      <CheckCircle className="w-12 h-12 text-green-600" />
                    </div>
                    <h4 className="text-2xl font-bold text-[#0F2A5C]">
                      {isEn ? "Thank You!" : "¡Gracias!"}
                    </h4>
                    <p className="text-gray-600 max-w-xs text-center">
                      {isEn
                        ? "We've received your information. Now select a time that works for you!"
                        : "Hemos recibido su información. ¡Ahora seleccione un horario que le convenga!"}
                    </p>
                    <a
                      href="https://calendar.app.google/22sg9MK8UexEBpfL9"
                      target="_blank"
                      rel="noopener noreferrer"
                      data-testid="button-contact-calendar"
                      className="mt-2 w-full h-14 flex items-center justify-center gap-3 bg-[#C82333] hover:bg-[#a91d2a] text-white font-bold rounded-full text-base transition-all hover:scale-[1.02] shadow-lg"
                    >
                      <Calendar className="w-5 h-5" />
                      {isEn ? "Select Your Time on Google Calendar" : "Seleccione su Horario en Google Calendar"}
                    </a>
                    <div className="flex items-center justify-center gap-2 pt-2">
                      <Lock className="w-4 h-4 text-[#1D428A]" />
                      <span className="text-sm text-gray-500">
                        {isEn ? "Your information is secure." : "Tu información está segura."}
                      </span>
                    </div>
                  </motion.div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-6 w-full flex flex-col flex-1 justify-evenly">
                    <div className="grid grid-cols-2 gap-4">
                      <Input 
                        required
                        data-testid="input-contact-first-name"
                        value={formData.first_name}
                        onChange={(e) => setFormData({ ...formData, first_name: e.target.value })}
                        placeholder={isEn ? "First Name *" : "Nombre *"}
                        className="h-12 bg-white border-gray-200 focus:border-[#1D428A] rounded-[2rem]"
                      />
                      <Input 
                        required
                        data-testid="input-contact-last-name"
                        value={formData.last_name}
                        onChange={(e) => setFormData({ ...formData, last_name: e.target.value })}
                        placeholder={isEn ? "Last Name *" : "Apellido *"}
                        className="h-12 bg-white border-gray-200 focus:border-[#1D428A] rounded-[2rem]"
                      />
                    </div>
                    
                    <Input 
                      required
                      data-testid="input-contact-email"
                      type="email"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder={isEn ? "Email Address *" : "Correo Electrónico *"}
                      className="h-12 bg-white border-gray-200 focus:border-[#1D428A] rounded-[2rem]"
                    />

                    <Input 
                      required
                      data-testid="input-contact-phone"
                      type="tel"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      placeholder={isEn ? "Phone number *" : "Número de teléfono *"}
                      className="h-12 bg-white border-gray-200 focus:border-[#1D428A] rounded-[2rem]"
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
                          ? "By not checking the box, I agree to be opted in by default to receive related blogs updates, marketing best practices from ARI Insurance."
                          : "Al no marcar la casilla, acepto estar incluido por defecto para recibir actualizaciones de blogs y mejores prácticas de marketing de ARI Insurance."}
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

                    <div className="flex items-center justify-center gap-2">
                      <Lock className="w-4 h-4 text-[#1D428A]" />
                      <span className="text-sm text-gray-500">
                        {isEn ? "Your information is secure." : "Tu información está segura."}
                      </span>
                    </div>
                  </form>
                )}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="bg-white rounded-[3rem] overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-300 hover:-translate-y-1 flex flex-col"
            >
              <div className="bg-[#0F2A5C] py-4 px-8 rounded-t-[3rem] flex items-center justify-center gap-3">
                <Shield className="w-5 h-5 text-white" />
                <h3 data-testid="text-contact-trust-title" className="text-lg font-bold text-white uppercase tracking-wide">
                  {isEn ? "Contact & Trust" : "Contacto y Confianza"}
                </h3>
              </div>
              <div className="h-1 bg-[#C82333]/60" />
              
              <div className="p-10 flex flex-col justify-center flex-1">
                <div className="space-y-8">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-full bg-[#1D428A]/10 flex items-center justify-center shrink-0">
                      <Phone className="w-6 h-6 text-[#1D428A]" />
                    </div>
                    <div>
                      <p className="text-sm text-gray-500 mb-1">{isEn ? "Call Us" : "Llámenos"}</p>
                      <p data-testid="text-phone-number" className="text-lg font-semibold text-[#1D428A]">(469) 951-4145</p>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-full bg-[#1D428A]/10 flex items-center justify-center shrink-0">
                      <Mail className="w-6 h-6 text-[#1D428A]" />
                    </div>
                    <div>
                      <p className="text-sm text-gray-500 mb-1">{isEn ? "Email Us" : "Escríbanos"}</p>
                      <p data-testid="text-email" className="text-lg font-semibold text-[#1D428A]">jorge@allriskinsured.com</p>
                    </div>
                  </div>

                  <div className="border-t border-gray-200 pt-8">
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 rounded-full bg-[#1D428A]/10 flex items-center justify-center shrink-0">
                        <Shield className="w-6 h-6 text-[#1D428A]" />
                      </div>
                      <div>
                        <p className="text-sm text-gray-500 mb-1">{isEn ? "Licensed & Regulated" : "Licenciado y Regulado"}</p>
                        <p className="text-gray-600 leading-relaxed">
                          {isEn 
                            ? "ARI Insurance operates legally, complies with heavy industry regulations, and ensures consumer trust."
                            : "ARI Insurance opera legalmente, cumple con las regulaciones de la industria y garantiza la confianza del consumidor."}
                        </p>
                        <p className="mt-3">
                          <span className="font-bold text-[#1D428A]">
                            {isEn ? "Active Business License (3423649)" : "Licencia Comercial Activa (3423649)"}
                          </span>{" "}
                          <span className="text-gray-700">
                            {isEn ? "backs every policy we provide." : "respalda cada póliza que proporcionamos."}
                          </span>
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
