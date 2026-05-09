import { motion } from 'motion/react';
import { Leaf, Coffee, Armchair } from 'lucide-react';
import aboutImage from '@/src/assets/images/regenerated_image_1778268051489.avif';

const highlights = [
  {
    icon: Leaf,
    title: "Quality Ingredients",
    description: "Thoughtfully sourced, carefully crafted every day."
  },
  {
    icon: Coffee,
    title: "Exceptional Coffee",
    description: "Specialty house brews and experimental coffee blends."
  },
  {
    icon: Armchair,
    title: "Cozy Ambiance",
    description: "A cherished culinary haven where tradition meets innovation."
  }
];

export default function About() {
  return (
    <section id="about" className="py-24 bg-cream overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col lg:flex-row items-center gap-16 mb-20">
          <motion.div 
            initial={{ opacity: 0, x: -60 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="flex-1"
          >
            <div className="relative inline-block mb-4">
              <h2 className="text-4xl md:text-5xl font-playfair font-bold text-neutral-900 leading-tight">
                A Culinary Haven in Ganesh Nagar
              </h2>
              <motion.div 
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.5 }}
                className="absolute -bottom-2 left-0 w-full h-1 bg-primary origin-left"
              />
            </div>
            <p className="text-lg text-neutral-600 mt-8 mb-6 leading-relaxed">
              Located in the vibrant heart of Ganesh Nagar, Lara Coffee And Creamery is a cherished culinary haven where tradition meets innovation. Our journey began with a simple vision: to create a space where every sip and bite tells a story of craftsmanship and passion.
            </p>
            <p className="text-lg text-neutral-600 leading-relaxed">
              Whether you're looking for a quiet corner to work, a place to catch up with friends, or simply a perfect cup of coffee, we've curated every detail of our ambiance to be your home away from home.
            </p>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 60 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="flex-1 relative"
          >
            <div className="aspect-[4/5] rounded-3xl overflow-hidden shadow-2xl relative">
              <img 
                src={aboutImage} 
                alt="Café Ambiance" 
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-primary/10" />
            </div>
            {/* Decorative element */}
            <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-primary/10 rounded-full blur-3xl" />
          </motion.div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {highlights.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.15 }}
              whileHover={{ scale: 1.05, translateY: -5 }}
              className="bg-white p-8 rounded-2xl shadow-sm border border-neutral-100 group transition-all"
            >
              <div className="w-14 h-14 bg-primary/5 rounded-xl flex items-center justify-center mb-6 text-primary group-hover:bg-primary group-hover:text-white transition-colors duration-300">
                <item.icon className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-bold mb-3">{item.title}</h3>
              <p className="text-neutral-600 leading-relaxed">{item.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
