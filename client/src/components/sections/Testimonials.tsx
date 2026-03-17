import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";
import { useLanguage } from "@/lib/LanguageContext";

const testimonials = [
  {
    id: 1,
    rating: 5,
    textEn: "I've known Mr. Urrutia for over 10 years and I can say he is a trustworthy, honest, educated, and pleasant person. He is very patient because he understands his clients' needs—for him, it's not just about selling a policy. He explains coverage benefits in a clear and understandable way, making communication much easier as a bilingual person. If he receives a message or a call, he always responds as soon as possible. When I purchased my final expense policy, I told my daughter that if I were to pass away, the first thing she should do is call him so he can help her with all the procedures.",
    textEs: "Conozco al Sr. Urrutia desde hace más de 10 años y puedo decir que es una persona confiable, honesta, educada y agradable. Es muy paciente porque entiende las necesidades de sus clientes; para él, no se trata solo de vender una póliza. Explica los beneficios de las coberturas de una manera clara y entendible, facilitando mucho la comunicación al ser una persona bilingüe. Si recibe un mensaje o una llamada, siempre responde a la brevedad posible. Cuando adquirí mi póliza de gastos funerarios, le comenté a mi hija que, en caso de fallecer, lo primero que debería hacer es llamarlo a él para que la ayude con todos los procedimientos.",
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
