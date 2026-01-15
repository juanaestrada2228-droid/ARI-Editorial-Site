import { motion } from "framer-motion";
import { Star, ChevronLeft, ChevronRight } from "lucide-react";
import { useState } from "react";
import { useLanguage } from "@/lib/LanguageContext";
import { Button } from "@/components/ui/button";

const testimonials = [
  {
    id: 1,
    rating: 5,
    textEn: "Jorge took the time to explain everything without jargon. For the first time, I understand exactly what I'm paying for. It's a total relief.",
    textEs: "Jorge se tomó el tiempo de explicarme todo sin tecnicismos. Por primera vez, entiendo exactamente qué estoy pagando. Es un alivio total.",
    author: "Elena G.",
    location: "Dallas, TX",
    initials: "EG",
  },
  {
    id: 2,
    rating: 5,
    textEn: "Since they're independent, they compared options and got me better coverage for less money. Pure honesty.",
    textEs: "Como son independientes, compararon opciones y me consiguieron mejor cobertura por menos precio. Honestidad pura.",
    author: "Marcus T.",
    location: "Plano, TX",
    initials: "MT",
  },
  {
    id: 3,
    rating: 5,
    textEn: "At ARI you're not a number. You deal directly with an expert who takes your peace of mind seriously.",
    textEs: "En ARI no eres un número. Tratas directamente con un experto que se toma en serio tu tranquilidad.",
    author: "Ricardo M.",
    location: "Fort Worth, TX",
    initials: "RM",
  },
];

export function Testimonials() {
  const { language } = useLanguage();
  const isEn = language === "en";
  const [currentIndex, setCurrentIndex] = useState(0);

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev === 0 ? testimonials.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev === testimonials.length - 1 ? 0 : prev + 1));
  };

  return (
    <section className="py-24 lg:py-32 bg-[#F9FAFB] relative overflow-hidden">
      <div className="container mx-auto px-6 max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-[#1D428A] mb-4">
            {isEn ? "What Our Clients Say" : "Lo Que Dicen Nuestros Clientes"}
          </h2>
          <p className="text-lg text-gray-500 max-w-xl">
            {isEn 
              ? "Trusted by families and businesses across Dallas-Fort Worth." 
              : "Confianza de familias y negocios en todo Dallas-Fort Worth."}
          </p>
        </motion.div>

        {/* Navigation Arrows */}
        <div className="flex justify-end gap-3 mb-8">
          <Button
            variant="outline"
            size="icon"
            onClick={handlePrev}
            className="w-12 h-12 rounded-full border-gray-200 hover:bg-[#1D428A] hover:text-white hover:border-[#1D428A] transition-all"
          >
            <ChevronLeft className="w-5 h-5" />
          </Button>
          <Button
            variant="outline"
            size="icon"
            onClick={handleNext}
            className="w-12 h-12 rounded-full border-gray-200 hover:bg-[#1D428A] hover:text-white hover:border-[#1D428A] transition-all"
          >
            <ChevronRight className="w-5 h-5" />
          </Button>
        </div>

        {/* Testimonial Cards - Desktop Grid */}
        <div className="hidden md:grid md:grid-cols-3 gap-8">
          {testimonials.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-white p-8 rounded-[24px] shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100 flex flex-col"
            >
              {/* Stars */}
              <div className="flex items-center gap-1 mb-6">
                {[...Array(5)].map((_, i) => (
                  <Star 
                    key={i} 
                    className={`w-5 h-5 ${i < item.rating ? "text-[#C82333] fill-[#C82333]" : "text-gray-300"}`} 
                  />
                ))}
              </div>

              {/* Quote */}
              <p className="text-gray-700 text-base leading-relaxed mb-8 flex-grow">
                "{isEn ? item.textEn : item.textEs}"
              </p>

              {/* Author */}
              <div className="flex items-center gap-4 pt-6 border-t border-gray-100">
                <div className="w-12 h-12 rounded-full bg-[#1D428A] flex items-center justify-center text-white font-bold text-sm">
                  {item.initials}
                </div>
                <div>
                  <div className="font-bold text-[#1D428A]">{item.author}</div>
                  <div className="text-sm text-gray-500">{item.location}</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Mobile Carousel */}
        <div className="md:hidden">
          <motion.div
            key={currentIndex}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="bg-white p-8 rounded-[24px] shadow-sm border border-gray-100"
          >
            {/* Stars */}
            <div className="flex items-center gap-1 mb-6">
              {[...Array(5)].map((_, i) => (
                <Star 
                  key={i} 
                  className={`w-5 h-5 ${i < testimonials[currentIndex].rating ? "text-[#C82333] fill-[#C82333]" : "text-gray-300"}`} 
                />
              ))}
            </div>

            {/* Quote */}
            <p className="text-gray-700 text-base leading-relaxed mb-8">
              "{isEn ? testimonials[currentIndex].textEn : testimonials[currentIndex].textEs}"
            </p>

            {/* Author */}
            <div className="flex items-center gap-4 pt-6 border-t border-gray-100">
              <div className="w-12 h-12 rounded-full bg-[#1D428A] flex items-center justify-center text-white font-bold text-sm">
                {testimonials[currentIndex].initials}
              </div>
              <div>
                <div className="font-bold text-[#1D428A]">{testimonials[currentIndex].author}</div>
                <div className="text-sm text-gray-500">{testimonials[currentIndex].location}</div>
              </div>
            </div>
          </motion.div>

          {/* Dots Indicator */}
          <div className="flex justify-center gap-2 mt-6">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentIndex(index)}
                className={`w-2.5 h-2.5 rounded-full transition-all ${
                  index === currentIndex ? "bg-[#1D428A] w-6" : "bg-gray-300"
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
