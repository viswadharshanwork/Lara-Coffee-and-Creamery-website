import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Download, ChevronRight, ChevronLeft } from 'lucide-react';
import { menuData } from '@/src/data/menuData';
import MenuCard from './MenuCard';
import { cn } from '@/src/lib/utils';

export default function Menu() {
  const categories = menuData.map(c => c.category);
  const [activeTab, setActiveTab] = useState(categories[0]);
  const [filteredItems, setFilteredItems] = useState(menuData[0].items);
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const categoryData = menuData.find(c => c.category === activeTab);
    if (categoryData) {
      setFilteredItems(categoryData.items);
    }
  }, [activeTab]);

  const scrollTabs = (direction: 'left' | 'right') => {
    if (scrollContainerRef.current) {
      const { scrollLeft, clientWidth } = scrollContainerRef.current;
      const scrollTo = direction === 'left' ? scrollLeft - 200 : scrollLeft + 200;
      scrollContainerRef.current.scrollTo({ left: scrollTo, behavior: 'smooth' });
    }
  };

  return (
    <section id="menu" className="py-24 bg-neutral-50">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="text-primary font-bold tracking-widest uppercase text-sm mb-2 block">Our Offerings</span>
          <h2 className="text-4xl md:text-5xl font-playfair font-bold text-neutral-900 mb-6">Explore Our Menu</h2>
          <p className="text-neutral-500 max-w-2xl mx-auto italic">
            "Price range: ₹200 – ₹400 per person. Every dish is prepared with passion."
          </p>
        </motion.div>

        {/* Categories Tab Bar */}
        <div className="relative mb-12 group">
          <button 
            onClick={() => scrollTabs('left')}
            className="absolute left-0 top-1/2 -translate-y-1/2 z-10 bg-white/80 backdrop-blur shadow-md p-2 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
          >
            <ChevronLeft className="w-5 h-5 text-neutral-600" />
          </button>
          
          <div 
            ref={scrollContainerRef}
            className="flex items-center gap-3 overflow-x-auto pb-4 scrollbar-hide px-4 mask-gradient"
          >
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setActiveTab(category)}
                className={cn(
                  "whitespace-nowrap px-6 py-3 rounded-full text-sm font-bold transition-all duration-300 border-2",
                  activeTab === category
                    ? "bg-primary border-primary text-white shadow-lg shadow-primary/20"
                    : "bg-white border-neutral-100 text-neutral-500 hover:border-primary/30 hover:text-primary"
                )}
              >
                {category}
              </button>
            ))}
          </div>

          <button 
            onClick={() => scrollTabs('right')}
            className="absolute right-0 top-1/2 -translate-y-1/2 z-10 bg-white/80 backdrop-blur shadow-md p-2 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
          >
            <ChevronRight className="w-5 h-5 text-neutral-600" />
          </button>
        </div>

        {/* Menu Items Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 min-h-[400px]">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="contents"
            >
              {filteredItems.map((item, i) => (
                <MenuCard key={item.name} item={item} index={i} />
              ))}
            </motion.div>
          </AnimatePresence>
        </div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
          className="mt-16 text-center"
        >
          <button className="inline-flex items-center gap-3 px-8 py-4 bg-neutral-900 text-white rounded-full font-bold hover:bg-neutral-800 transition-all active:scale-95 shadow-xl">
            <Download className="w-5 h-5 text-primary" />
            View Full Menu (PDF)
          </button>
        </motion.div>
      </div>
    </section>
  );
}
