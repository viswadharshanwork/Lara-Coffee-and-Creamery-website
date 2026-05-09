import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Coffee, Menu, X, Star } from 'lucide-react';
import { cn } from '@/src/lib/utils';

const navLinks = [
  { name: 'Home', href: '#home' },
  { name: 'About', href: '#about' },
  { name: 'Menu', href: '#menu' },
  { name: 'Highlights', href: '#highlights' },
  { name: 'Location', href: '#location' },
  { name: 'Reviews', href: '#reviews' },
];

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const target = document.querySelector(href);
    if (target) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = target.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
    setIsMobileMenuOpen(false);
  };

  return (
    <nav
      className={cn(
        'fixed top-0 left-0 w-full z-50 transition-all duration-300',
        isScrolled
          ? 'bg-cream/90 backdrop-blur-md shadow-md py-4'
          : 'bg-transparent py-6'
      )}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 flex items-center justify-between">
        <a 
          href="#home" 
          onClick={(e) => handleNavClick(e, '#home')}
          className="flex items-center gap-2 group shrink-0"
        >
          <div className="bg-primary p-2 rounded-full transform transition-transform group-hover:rotate-12 h-10 w-10 flex items-center justify-center">
            <Coffee className="text-white w-5 h-5 flex-shrink-0" />
          </div>
          <span className={cn(
            "text-lg sm:text-xl font-bold tracking-tight transition-colors whitespace-nowrap",
            isScrolled ? "text-neutral-900" : "text-white"
          )}>
            LARA <span className="font-playfair font-normal italic text-primary">Coffee</span>
          </span>
        </a>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-6 lg:gap-8">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={(e) => handleNavClick(e, link.href)}
              className={cn(
                "relative text-sm font-medium transition-colors hover:text-primary group",
                isScrolled ? "text-neutral-600" : "text-white/90"
              )}
            >
              {link.name}
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-primary transition-all duration-300 group-hover:w-full" />
            </a>
          ))}
          <div className={cn(
            "flex items-center gap-1.5 px-3 py-1.5 rounded-full border text-xs font-semibold shrink-0",
            isScrolled 
              ? "bg-primary/10 border-primary/20 text-primary" 
              : "bg-white/10 border-white/20 text-white"
          )}>
            <Star className="w-3 h-3 fill-current" />
            4.4 Rating
          </div>
        </div>

        {/* Mobile View Right Side */}
        <div className="flex items-center gap-2">
          <button
            onClick={(e) => handleNavClick(e, '#menu')}
            className={cn(
              "flex items-center gap-1.5 px-3 sm:px-4 py-2 rounded-full text-[10px] sm:text-xs font-bold transition-all active:scale-95",
              isScrolled 
                ? "bg-primary text-white shadow-md hover:bg-primary-dark" 
                : "bg-white text-neutral-900 hover:bg-white/90"
            )}
          >
            ORDER NOW
          </button>
          <div className={cn(
            "flex md:hidden items-center gap-1 sm:gap-2",
            isScrolled ? "text-neutral-900" : "text-white"
          )}>
            <div className={cn(
              "hidden xs:flex items-center gap-1 px-2.5 py-1.5 rounded-full border text-[10px] font-bold shrink-0",
              isScrolled 
                ? "bg-primary/10 border-primary/20 text-primary" 
                : "bg-white/10 border-white/20 text-white"
            )}>
              <Star className="w-3 h-3 fill-current" />
              4.4
            </div>
            <button
              className="p-2 rounded-lg transition-colors flex items-center justify-center w-8 h-8 sm:w-10 sm:h-10"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              aria-label="Toggle Menu"
            >
              {isMobileMenuOpen ? <X className="w-5 h-5 sm:w-6 sm:h-6" /> : <Menu className="w-5 h-5 sm:w-6 sm:h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 w-full bg-cream border-t border-neutral-100 shadow-xl py-6 px-6 md:hidden"
          >
            <div className="flex flex-col gap-4">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link.href)}
                  className="text-lg font-medium text-neutral-800 hover:text-primary transition-colors"
                >
                  {link.name}
                </a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
