import { motion } from 'motion/react';
import { Coffee, Pizza, Leaf, Laptop } from 'lucide-react';

const highlightItems = [
  {
    icon: Coffee,
    title: "Specialty Coffee",
    description: "House brews, frappes & experimental blends that redefine your caffeine routine."
  },
  {
    icon: Pizza,
    title: "All-Day Dining",
    description: "From hearty breakfast to late-night bites, satisfy every craving anytime."
  },
  {
    icon: Leaf,
    title: "Fresh Ingredients",
    description: "Thoughtfully sourced, carefully crafted with a focus on quality and taste."
  },
  {
    icon: Laptop,
    title: "Work-Friendly",
    description: "Charging points, cozy seating, and free Wi-Fi for your productive sessions."
  }
];

export default function Highlights() {
  return (
    <section id="highlights" className="py-24 bg-neutral-900 text-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-playfair font-bold mb-6"
          >
            Why Choose Lara?
          </motion.h2>
          <motion.div 
            initial={{ width: 0 }}
            whileInView={{ width: "80px" }}
            viewport={{ once: true }}
            className="h-1 bg-primary mx-auto"
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {highlightItems.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.12 }}
              whileHover={{ scale: 1.03, borderColor: "rgba(140, 98, 57, 0.4)" }}
              className="group p-8 rounded-3xl bg-white/5 border border-white/10 transition-all duration-300 flex flex-col items-center text-center hover:bg-white/10"
            >
              <div className="w-16 h-16 bg-primary/20 rounded-full flex items-center justify-center mb-6 border border-primary/30 group-hover:bg-primary transition-colors duration-500">
                <motion.div
                  initial={{ rotate: 0 }}
                  whileInView={{ rotate: 360 }}
                  viewport={{ once: true }}
                  transition={{ duration: 1, delay: i * 0.12 + 0.3 }}
                >
                  <item.icon className="w-8 h-8 text-primary group-hover:text-white transition-colors" />
                </motion.div>
              </div>
              <h3 className="text-xl font-bold mb-3">{item.title}</h3>
              <p className="text-white/60 text-sm leading-relaxed">{item.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
