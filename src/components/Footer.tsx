import { motion } from 'motion/react';
import { Coffee, Instagram, Facebook, MapPin, Phone, Mail, ArrowUp, Star } from 'lucide-react';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-neutral-900 text-white pt-24 pb-12 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
           initial={{ opacity: 0, y: 50 }}
           whileInView={{ opacity: 1, y: 0 }}
           viewport={{ once: true }}
           transition={{ duration: 0.8 }}
           className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-20"
        >
          {/* Brand Col */}
          <div className="space-y-6">
            <div className="flex items-center gap-2 group cursor-pointer" onClick={scrollToTop}>
              <div className="bg-primary p-2 rounded-full transform transition-transform group-hover:rotate-12">
                <Coffee className="text-white w-6 h-6" />
              </div>
              <span className="text-2xl font-bold tracking-tight">
                LARA <span className="font-playfair font-normal italic text-primary">Coffee</span>
              </span>
            </div>
            <p className="text-white/50 leading-relaxed text-sm">
              Handcrafted coffee, artisan food & a cozy corner — right in the heart of Madurai. We bring tradition and innovation together in every cup.
            </p>
            <div className="flex items-center gap-4">
              {[
                { icon: Instagram, href: "https://www.instagram.com/laracoffeeandcreamery/" },
                { icon: Facebook, href: "#" },
                { icon: MapPin, href: "#location" }
              ].map((social, i) => (
                <motion.a
                  key={i}
                  href={social.href}
                  whileHover={{ scale: 1.2, rotate: 360, color: "#8C6239" }}
                  className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-white/60 hover:border-primary transition-all duration-300"
                >
                  <social.icon className="w-5 h-5" />
                </motion.a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-6">
            <h4 className="text-lg font-bold font-playfair border-b border-primary/20 pb-2 inline-block">Quick Links</h4>
            <ul className="space-y-3">
              {['Home', 'About', 'Menu', 'Location', 'Reviews'].map((link) => (
                <li key={link}>
                  <a 
                    href={`#${link.toLowerCase()}`} 
                    className="text-white/60 hover:text-white transition-colors text-sm flex items-center gap-2 group"
                  >
                    <span className="w-1.5 h-1.5 bg-primary rounded-full scale-0 group-hover:scale-100 transition-transform" />
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div className="space-y-6">
            <h4 className="text-lg font-bold font-playfair border-b border-primary/20 pb-2 inline-block">Contact Us</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-primary shrink-0" />
                <span className="text-white/60 text-sm leading-relaxed">
                  Plot No. 19, Ganesh Nagar, Swami Vivekananda Nagar, Sambakulam, Madurai – 625007
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-primary shrink-0" />
                <span className="text-white/60 text-sm">+91 7947147507</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-primary shrink-0" />
                <span className="text-white/60 text-sm">hello@laracoffee.com</span>
              </li>
            </ul>
          </div>

          {/* Business Hours Summary */}
          <div className="space-y-6">
            <h4 className="text-lg font-bold font-playfair border-b border-primary/20 pb-2 inline-block">We're Open</h4>
            <div className="bg-white/5 p-6 rounded-2xl border border-white/10 space-y-2">
              <p className="text-sm font-bold">Monday – Sunday</p>
              <p className="text-xs text-white/50">12:00 PM – 11:00 PM</p>
              <div className="pt-4">
                <div className="inline-flex items-center gap-2 bg-primary/20 text-primary px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest border border-primary/30">
                  <Star className="w-3 h-3 fill-current" />
                  4.4 Rating · 517 Reviews
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        <div className="pt-12 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-6">
          <p className="text-white/30 text-xs">
            © {currentYear} Lara Coffee and Creamery. All rights reserved.
          </p>
          <button 
            onClick={scrollToTop}
            className="group flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-primary hover:text-white transition-colors"
          >
            Back to Top 
            <div className="w-8 h-8 rounded-full border border-primary group-hover:bg-primary group-hover:text-white flex items-center justify-center transition-all">
              <ArrowUp className="w-4 h-4" />
            </div>
          </button>
        </div>
      </div>
    </footer>
  );
}
