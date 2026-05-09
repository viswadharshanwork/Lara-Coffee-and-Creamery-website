import { motion } from 'motion/react';
import { Star, ArrowRight, MapPin } from 'lucide-react';
import { cn } from '@/src/lib/utils';

export default function Hero() {
  const scrollToMenu = () => {
    const menuSection = document.querySelector('#menu');
    if (menuSection) {
      window.scrollTo({
        top: menuSection.getBoundingClientRect().top + window.scrollY - 80,
        behavior: 'smooth'
      });
    }
  };

  return (
    <section id="home" className="relative h-screen min-h-[700px] w-full overflow-hidden flex items-center justify-center">
      {/* Ken Burns Background */}
      <div className="absolute inset-0 z-0">
        <div 
          className="w-full h-full bg-cover bg-center animate-ken-burns scale-110"
          style={{ 
            backgroundImage: 'url("https://lh3.googleusercontent.com/d/1NXA4y59bddwMpPALsfBoe94EKnGZXaxi")',
          }}
        />
        <div className="absolute inset-0 bg-black/50" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 text-center text-white">
        <motion.div
           initial={{ opacity: 0, scale: 0.8 }}
           animate={{ opacity: 1, scale: 1 }}
           transition={{ duration: 0.8, delay: 0.2 }}
           className="mb-6 inline-flex items-center gap-2 bg-white/10 backdrop-blur-md border border-white/20 px-4 py-2 rounded-full"
        >
          <div className="flex gap-0.5">
            {[1, 2, 3, 4, 5].map((s) => (
              <Star key={s} className={cn("w-4 h-4 fill-primary text-primary", s === 5 && "opacity-50")} />
            ))}
          </div>
          <span className="text-sm font-medium">4.4 / 5 · 517 Reviews on Google</span>
        </motion.div>

        <h1 className="text-[clamp(2.5rem,8vw,6rem)] font-playfair font-bold mb-6 leading-[1.1]">
          {["Where", "Every", "Sip", "Tells", "a", "Story"].map((word, i) => (
            <motion.span
              key={i}
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: i * 0.08 + 0.4 }}
              className="inline-block mr-[0.25em]"
            >
              {word}
            </motion.span>
          ))}
        </h1>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.2 }}
          className="text-base md:text-xl text-white/80 max-w-2xl mx-auto mb-10 font-inter px-4"
        >
          Handcrafted coffee, artisan food & a cozy corner — right in the heart of Madurai.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.4 }}
          className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-4 px-6 sm:px-0"
        >
          <button 
            onClick={scrollToMenu}
            className="group relative px-8 py-4 bg-primary text-white font-bold rounded-full overflow-hidden flex items-center gap-2 transition-all hover:scale-105 active:scale-95 w-full sm:w-auto"
          >
            <span className="relative z-10">Explore Our Menu</span>
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            <div className="absolute inset-0 bg-primary-dark translate-x-[-100%] hover:translate-x-0 transition-transform duration-300" />
          </button>
          <a 
            href="https://www.instagram.com/laracoffeeandcreamery/"
            target="_blank"
            rel="noopener noreferrer"
            className="px-8 py-4 bg-transparent border-2 border-white/30 text-white font-bold rounded-full hover:bg-white hover:text-neutral-900 transition-all active:scale-95 flex items-center gap-2 w-full sm:w-auto"
          >
            <MapPin className="w-5 h-5" />
            Find Us
          </a>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <div className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center p-1">
          <div className="w-1.5 h-1.5 bg-white rounded-full" />
        </div>
      </motion.div>
    </section>
  );
}
