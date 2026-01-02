import { motion } from "framer-motion";
import { Star } from "lucide-react";
import coupleImg from "@assets/generated_images/happy_couple_dallas_insurance.png";

const testimonials = [
  {
    id: 1,
    rating: 4.9,
    text: "The level of attention and care is unmatched. They truly understand the importance of delivering exceptional customer service.",
    author: "Ricardo Shepard",
    location: "Dallas, TX",
  },
  {
    id: 2,
    rating: 5.0,
    text: "Highly recommend ARI to anyone in need of a reliable partner. They made the process easy and stress-free.",
    author: "Sarah B.",
    location: "Plano, TX",
  }
];

const mainTestimonial = {
  id: 3,
  rating: 4.9,
  text: "I couldn't be happier with the service I received. Professional, responsive, and went above and beyond.",
  author: "Michael T.",
  location: "Frisco, TX",
};

export function Testimonials() {
  return (
    <section className="py-32 bg-secondary/30 relative overflow-hidden">
      {/* Abstract background element */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-accent/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          
          <div className="space-y-12">
            <motion.div 
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <span className="text-accent font-semibold tracking-wider text-sm uppercase mb-4 block">
                Social Proof
              </span>
              <h2 className="text-4xl md:text-5xl font-bold text-primary mb-8 leading-tight">
                We love hearing <br />from our families.
              </h2>
              <p className="text-lg text-muted-foreground leading-relaxed max-w-md mb-10">
                See what our customers are saying about their interactions with us. Our dedication to showing you only genuine, truthful, and comprehensive evaluations.
              </p>

              {/* Specific testimonial moved underneath the text */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 }}
                className="bg-white p-8 rounded-[2rem] shadow-xl border border-primary/5 max-w-md relative"
              >
                <div className="flex items-center gap-1 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className={`w-4 h-4 ${i < Math.floor(mainTestimonial.rating) ? "text-accent fill-accent" : "text-gray-300"}`} />
                  ))}
                  <span className="ml-2 font-bold text-primary text-sm">{mainTestimonial.rating} out of 5 stars</span>
                </div>
                
                <p className="text-lg font-medium text-primary mb-6 leading-snug">
                  "{mainTestimonial.text}"
                </p>
                
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center text-primary font-bold">
                    {mainTestimonial.author.charAt(0)}
                  </div>
                  <div>
                    <div className="font-bold text-primary text-sm">{mainTestimonial.author}</div>
                    <div className="text-xs text-muted-foreground">{mainTestimonial.location}</div>
                  </div>
                </div>
              </motion.div>
            </motion.div>

            {/* Happy Couple Image */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="relative rounded-[2.5rem] overflow-hidden shadow-2xl aspect-video max-w-md"
            >
              <img src={coupleImg} alt="Happy Couple" className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
            </motion.div>
          </div>

          <div className="flex flex-col gap-8">
            {testimonials.map((item, index) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.15 }}
                className={`bg-white p-8 md:p-10 rounded-[2rem] shadow-sm hover:shadow-xl transition-all duration-300 border border-primary/5 ${index % 2 !== 0 ? "lg:translate-x-8" : ""}`}
              >
                <div className="flex items-center gap-1 mb-6">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className={`w-4 h-4 ${i < Math.floor(item.rating) ? "text-accent fill-accent" : "text-gray-300"}`} />
                  ))}
                  <span className="ml-2 font-bold text-primary">{item.rating} out of 5 stars</span>
                </div>
                
                <p className="text-xl md:text-2xl font-medium text-primary mb-8 leading-snug">
                  "{item.text}"
                </p>
                
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-secondary flex items-center justify-center text-primary font-bold text-lg">
                    {item.author.charAt(0)}
                  </div>
                  <div>
                    <div className="font-bold text-primary">{item.author}</div>
                    <div className="text-sm text-muted-foreground">{item.location}</div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}
