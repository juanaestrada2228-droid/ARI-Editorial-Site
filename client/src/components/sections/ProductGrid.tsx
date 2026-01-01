import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import rentersImg from "@assets/generated_images/modern_apartment_interior.png";
import lifeImg from "@assets/generated_images/family_outdoors.png";
import autoImg from "@assets/generated_images/luxury_car_on_road.png";
import homeImg from "@assets/generated_images/modern_suburban_house.png";

const categories = [
  {
    id: "home",
    title: "Homeowners",
    description: "Protect your sanctuary with comprehensive coverage designed for modern living.",
    image: homeImg,
    size: "large", // spans 2 cols
  },
  {
    id: "auto",
    title: "Vehicles & Marine",
    description: "Get reliable coverage that keeps you moving with confidence.",
    image: autoImg,
    size: "regular",
  },
  {
    id: "life",
    title: "Life Insurance",
    description: "Plan for the future with confidence. Secure a life insurance policy that helps protect what matters most.",
    image: lifeImg,
    size: "regular",
  },
  {
    id: "renters",
    title: "Renters",
    description: "Safeguard your personal belongings and lifestyle within your leased space.",
    image: rentersImg,
    size: "regular",
  },
];

export function ProductGrid() {
  return (
    <section className="py-32 bg-white">
      <div className="container mx-auto px-6">
        <div className="mb-20 text-center max-w-2xl mx-auto">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl font-bold text-primary mb-6"
          >
            Comprehensive coverage for every stage of life
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-lg text-muted-foreground leading-relaxed"
          >
            Your lifestyle is unique, and your insurance should be too. From your home and family to your business, we offer personalized solutions backed by local insight.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {categories.map((category, index) => (
            <motion.div
              key={category.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.6 }}
              className={`group cursor-pointer ${category.size === "large" ? "md:col-span-2 lg:col-span-2" : ""}`}
            >
              <div className="relative overflow-hidden rounded-3xl aspect-[4/3] mb-6 shadow-sm group-hover:shadow-xl transition-all duration-500">
                <div className="absolute inset-0 bg-black/10 group-hover:bg-black/0 transition-colors z-10" />
                <img 
                  src={category.image} 
                  alt={category.title}
                  className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700 ease-out"
                />
              </div>
              <div className="space-y-3 px-2">
                <h3 className="text-2xl font-bold text-primary group-hover:text-accent transition-colors">
                  {category.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed max-w-md">
                  {category.description}
                </p>
                <div className="flex items-center text-sm font-semibold text-primary/80 group-hover:translate-x-1 transition-transform">
                  Learn More <ArrowUpRight className="w-4 h-4 ml-1" />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
