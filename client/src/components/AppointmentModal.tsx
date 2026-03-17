import { useState } from "react";
import { motion } from "framer-motion";
import { useLanguage } from "@/lib/LanguageContext";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";
import { X, Loader2, Lock, CheckCircle, Calendar } from "lucide-react";

interface AppointmentModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function AppointmentModal({ isOpen, onClose }: AppointmentModalProps) {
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

  if (!isOpen) return null;

  const handleClose = () => {
    onClose();
    setTimeout(() => {
      setIsSuccess(false);
      setFormData({ first_name: "", last_name: "", email: "", phone: "", opt_out: false });
    }, 300);
  };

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
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={handleClose} />
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.9 }}
        className="relative bg-white rounded-[3rem] shadow-2xl w-full max-w-lg overflow-hidden z-10"
      >
        <button
          onClick={handleClose}
          data-testid="button-modal-close"
          className="absolute top-6 right-6 w-10 h-10 rounded-full bg-gray-100 hover:bg-gray-200 flex items-center justify-center transition-colors z-20"
        >
          <X className="w-6 h-6 text-gray-600" />
        </button>
        
        <div className="bg-[#0F2A5C] py-4 px-8">
          <h3 className="text-lg font-bold text-white uppercase tracking-wide text-center">
            {isEn ? "Make an Appointment" : "Hacer una Cita"}
          </h3>
        </div>
        <div className="h-1 bg-[#C82333]/60" />
        
        <div className="p-8 flex flex-col justify-center items-center text-center">
          {isSuccess ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, ease: "easeOut" }}
              className="py-8 flex flex-col items-center gap-4"
            >
              <div className="w-20 h-20 rounded-full bg-green-100 flex items-center justify-center">
                <CheckCircle className="w-12 h-12 text-green-600" />
              </div>
              <h4 className="text-2xl font-bold text-[#0F2A5C]">
                {isEn ? "Thank You!" : "¡Gracias!"}
              </h4>
              <p className="text-gray-600 max-w-xs">
                {isEn
                  ? "We've received your information. Now select a time that works for you!"
                  : "Hemos recibido su información. ¡Ahora seleccione un horario que le convenga!"}
              </p>
              <a
                href="https://calendar.app.google/22sg9MK8UexEBpfL9"
                target="_blank"
                rel="noopener noreferrer"
                data-testid="button-calendar-redirect"
                className="mt-2 w-full h-14 flex items-center justify-center gap-3 bg-[#C82333] hover:bg-[#a91d2a] text-white font-bold rounded-full text-base transition-all hover:scale-[1.02] shadow-lg"
              >
                <Calendar className="w-5 h-5" />
                {isEn ? "Step 2: Select Your Time on Google Calendar" : "Paso 2: Seleccione su Horario en Google Calendar"}
              </a>
              <Button
                onClick={handleClose}
                data-testid="button-modal-done"
                className="mt-2 h-10 px-8 bg-gray-100 hover:bg-gray-200 text-gray-600 font-medium rounded-full text-sm transition-all"
              >
                {isEn ? "Close" : "Cerrar"}
              </Button>
              <div className="flex items-center justify-center gap-2 pt-2">
                <Lock className="w-4 h-4 text-[#1D428A]" />
                <span className="text-sm text-gray-500">
                  {isEn ? "Your information is secure." : "Tu información está segura."}
                </span>
              </div>
            </motion.div>
          ) : (
            <>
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
                    className="h-12 bg-white border-gray-200 focus:border-[#1D428A] rounded-[2rem]"
                  />
                  <Input
                    required
                    data-testid="input-last-name"
                    value={formData.last_name}
                    onChange={(e) => setFormData({ ...formData, last_name: e.target.value })}
                    placeholder={isEn ? "Last Name *" : "Apellido *"}
                    className="h-12 bg-white border-gray-200 focus:border-[#1D428A] rounded-[2rem]"
                  />
                </div>

                <Input
                  required
                  type="email"
                  data-testid="input-email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  placeholder={isEn ? "Email Address *" : "Correo Electrónico *"}
                  className="h-12 bg-white border-gray-200 focus:border-[#1D428A] rounded-[2rem]"
                />

                <Input
                  required
                  type="tel"
                  data-testid="input-phone"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  placeholder={isEn ? "Phone number *" : "Número de teléfono *"}
                  className="h-12 bg-white border-gray-200 focus:border-[#1D428A] rounded-[2rem]"
                />

                <div className="flex items-start gap-3 py-2 text-left">
                  <Checkbox
                    id="modal-opt-out"
                    checked={formData.opt_out}
                    onCheckedChange={(checked) => setFormData({ ...formData, opt_out: !!checked })}
                    className="mt-1 border-gray-300 data-[state=checked]:bg-[#C82333] data-[state=checked]:border-[#C82333]"
                  />
                  <label htmlFor="modal-opt-out" className="text-xs text-gray-500 leading-relaxed cursor-pointer">
                    {isEn 
                      ? "I don't want to receive emails about ARI Insurance and related blogs updates, marketing best practices, and promotions from ARI Insurance. By not checking the box, I agree to be opted in by default."
                      : "No quiero recibir correos sobre ARI Insurance, actualizaciones de blogs, mejores prácticas de marketing y promociones de ARI Insurance. Al no marcar la casilla, acepto estar incluido por defecto."}
                  </label>
                </div>

                <Button
                  disabled={isSubmitting}
                  type="submit"
                  data-testid="button-submit-appointment"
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
            </>
          )}
        </div>
      </motion.div>
    </div>
  );
}
