import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";
import { useLanguage } from "@/lib/LanguageContext";

const testimonials = [
  {
    id: 1,
    rating: 5,
    textEn: "I've been with Jorge and ARI Insurance since 2005. He has always been a great agent to me and my family. When I had an accident, Jorge took care of everything immediately. I've been a faithful customer because they always provide a great service to the community.",
    textEs: "He estado con Jorge y ARI Insurance desde 2005. Siempre ha sido un excelente agente para mí y mi familia. Cuando tuve un accidente, Jorge se encargó de todo inmediatamente. He sido un cliente fiel porque siempre brindan un excelente servicio a la comunidad.",
    author: "Maurice R.",
    location: "Dallas, TX",
    initials: "MR",
  },
  {
    id: 2,
    rating: 5,
    textEn: "I came across this agency by recommendation of a friend. At first, I was hesitant after shopping around with other insurances that just wanted my money. Jorge took the time to shop around for the perfect insurance that worked for my budget. He ended up saving me money and I am very happy with the service.",
    textEs: "Conocí esta agencia por recomendación de un amigo. Al principio, dudaba después de buscar en otras aseguradoras que solo querían mi dinero. Jorge se tomó el tiempo de buscar el seguro perfecto que funcionara para mi presupuesto. Terminó ahorrándome dinero y estoy muy contento con el servicio.",
    author: "Claudia H.",
    location: "Plano, TX",
    initials: "CH",
  },
  {
    id: 3,
    rating: 5,
    textEn: "Great company. Great service. I've been a customer for 8 years and they always find the best, most price-friendly policies. I highly recommend ARI Insurance Services because Jorge is amazing, very responsive, and remembers his clients by name.",
    textEs: "Gran compañía. Gran servicio. He sido cliente durante 8 años y siempre encuentran las mejores pólizas con los mejores precios. Recomiendo altamente ARI Insurance Services porque Jorge es increíble, muy receptivo y recuerda a sus clientes por nombre.",
    author: "Javier G.",
    location: "Fort Worth, TX",
    initials: "JG",
  },
];

export function Testimonials() {
  const { language } = useLanguage();
  const isEn = language === "en";

  return (
    <section className="py-20 lg:py-28 bg-white">
      <div className="container mx-auto px-6 max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-2"
        >
          <h2 data-testid="text-testimonials-title" className="text-3xl md:text-4xl lg:text-5xl font-bold text-[#1D428A] mb-2">
            {isEn ? "What Our Clients Say" : "Lo Que Dicen Nuestros Clientes"}
          </h2>
          <p data-testid="text-testimonials-subtitle" className="text-lg text-slate-500">
            {isEn 
              ? "Trusted by families and businesses across Dallas-Fort Worth." 
              : "Confianza de familias y negocios en todo Dallas-Fort Worth."}
          </p>
        </motion.div>

        {/* Testimonial Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-4">
          {testimonials.map((item, index) => (
            <motion.div
              key={item.id}
              data-testid={`card-testimonial-${item.id}`}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="relative bg-[#E8F4FC] p-8 rounded-3xl shadow-sm hover:shadow-lg transition-all duration-300"
            >
              {/* Quote icon top-left */}
              <Quote className="absolute top-6 left-6 w-6 h-6 text-[#C82333] opacity-60 rotate-180" />
              
              {/* Quote icon bottom-right */}
              <Quote className="absolute bottom-6 right-6 w-6 h-6 text-[#C82333] opacity-60" />

              <div className="pt-6">
                {/* Stars */}
                <div className="flex items-center gap-1 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star 
                      key={i} 
                      className={`w-5 h-5 ${i < item.rating ? "text-[#C82333] fill-[#C82333]" : "text-gray-300"}`} 
                    />
                  ))}
                </div>

                {/* Quote Text */}
                <p data-testid={`text-testimonial-${item.id}`} className="text-gray-700 text-base leading-relaxed mb-8">
                  "{isEn ? item.textEn : item.textEs}"
                </p>

                {/* Author Footer */}
                <div className="flex items-center gap-4 pt-4 border-t border-[#1D428A]/10">
                  <div className="w-12 h-12 rounded-full bg-[#1D428A] flex items-center justify-center text-white font-bold text-sm">
                    {item.initials}
                  </div>
                  <div>
                    <div data-testid={`text-author-${item.id}`} className="font-bold text-[#1D428A]">{item.author}</div>
                    <div className="text-sm text-slate-500">{item.location}</div>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
