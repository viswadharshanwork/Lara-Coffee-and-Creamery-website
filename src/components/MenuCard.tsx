import React from 'react';
import { motion } from 'motion/react';
import { Leaf, Flame, Plus } from 'lucide-react';
import { cn } from '@/src/lib/utils';
import type { MenuItem } from '@/src/data/menuData';

interface MenuCardProps {
  item: MenuItem;
  index: number;
  key?: React.Key;
}

export default function MenuCard({ item, index }: MenuCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.05 }}
      whileHover={{ y: -6 }}
      className="bg-white p-6 rounded-2xl shadow-sm border border-neutral-100 flex flex-col justify-between hover:shadow-xl transition-all duration-300 relative group"
    >
      <div>
        <div className="flex items-start justify-between gap-4 mb-2">
          <div className="flex items-center gap-2">
            <h3 className="font-bold text-lg leading-tight text-neutral-900">{item.name}</h3>
            {item.veg ? (
              <div className="w-2.5 h-2.5 rounded-full bg-green-500 shadow-[0_0_8px_rgba(34,197,94,0.5)] shrink-0" title="Veg" />
            ) : (
              <div className="w-2.5 h-2.5 rounded-full bg-red-500 shadow-[0_0_8px_rgba(239,44,44,0.5)] shrink-0" title="Non-Veg" />
            )}
          </div>
          <span className="font-playfair font-bold text-primary shrink-0 text-lg">₹{item.price}</span>
        </div>

        {item.description && (
          <p className="text-sm text-neutral-500 line-clamp-2 mb-4 leading-relaxed">
            {item.description}
          </p>
        )}

        {item.popular && (
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ duration: 0.5, delay: index * 0.05 + 0.3 }}
            className="inline-flex items-center gap-1 bg-amber-100 text-amber-700 text-[10px] font-black uppercase tracking-wider px-2 py-0.5 rounded-full mb-3 shadow-sm border border-amber-200"
          >
            <Flame className="w-3 h-3 fill-current" />
            Popular
          </motion.div>
        )}
      </div>

      <div className="mt-4 flex items-center justify-between">
        <button className="text-xs font-semibold text-primary/60 hover:text-primary transition-colors flex items-center gap-1 group/btn min-h-[44px]">
          View Details
          <span className="w-0 h-px bg-primary transition-all duration-300 group-hover/btn:w-full" />
        </button>
        
        <button 
          className="w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-neutral-900 text-white flex items-center justify-center hover:bg-primary transition-colors shadow-lg active:scale-90 group-hover:scale-105 transition-transform min-w-[44px] min-h-[44px]"
          aria-label={`Add ${item.name} to order`}
        >
          <Plus className="w-5 h-5 sm:w-6 sm:h-6" />
        </button>
      </div>
    </motion.div>
  );
}
