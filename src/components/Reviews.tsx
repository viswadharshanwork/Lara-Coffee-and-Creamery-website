import { motion } from 'motion/react';
import { Star, MessageSquare } from 'lucide-react';
import { cn } from '@/src/lib/utils';

const reviews = [
  {
    name: "Arjun V.",
    rating: 5,
    text: "The best hot chocolate in Madurai! The ambiance is so cozy, perfect for working or catching up with friends.",
    date: "2 weeks ago"
  },
  {
    name: "Priya S.",
    rating: 4,
    text: "Loved the Pulled Chicken Sandwich and their Filter Coffee. Genuine taste and very friendly staff.",
    date: "1 month ago"
  },
  {
    name: "Mohamed R.",
    rating: 5,
    text: "A hidden gem in Ganesh Nagar. Their double chocolate cake is a must-try. Clean and well-maintained.",
    date: "3 weeks ago"
  }
];

const sentimentTags = ["#delicious food", "#cozy ambiance", "#great coffee", "#friendly staff", "#pastries"];

const RatingBar = ({ star, width, delay }: { star: number, width: string, delay: number }) => (
  <div className="flex items-center gap-4 group">
    <span className="text-sm font-bold text-neutral-500 w-4">{star}★</span>
    <div className="flex-1 h-2.5 bg-neutral-100 rounded-full overflow-hidden">
      <motion.div 
        initial={{ width: 0 }}
        whileInView={{ width }}
        viewport={{ once: true }}
        transition={{ duration: 1, delay, ease: "easeOut" }}
        className="h-full bg-primary"
      />
    </div>
    <span className="text-xs text-neutral-400 opacity-0 group-hover:opacity-100 transition-opacity">70%</span>
  </div>
);

export default function Reviews() {
  return (
    <section id="reviews" className="py-24 bg-neutral-50 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center mb-20">
          
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-5 space-y-8"
          >
            <div>
              <h2 className="text-4xl md:text-5xl font-playfair font-bold text-neutral-900 mb-4">Loved by the Community</h2>
              <p className="text-neutral-500 italic">517 authentic reviews from satisfied coffee lovers across Madurai.</p>
            </div>

            <div className="bg-white p-8 rounded-3xl shadow-sm border border-neutral-100 space-y-6">
              <div className="flex items-end gap-4 mb-2">
                <motion.span 
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true }}
                  className="text-6xl font-bold text-neutral-900 leading-none"
                >
                  4.4
                </motion.span>
                <div className="pb-1">
                  <div className="flex gap-0.5 text-primary mb-1">
                    {[1,2,3,4].map(i => <Star key={i} className="w-5 h-5 fill-current" />)}
                    <Star className="w-5 h-5 fill-current opacity-50" />
                  </div>
                  <span className="text-sm text-neutral-400 font-medium tracking-tight">GLOBAL RATING</span>
                </div>
              </div>

              <div className="space-y-3">
                <RatingBar star={5} width="70%" delay={0.1} />
                <RatingBar star={4} width="20%" delay={0.2} />
                <RatingBar star={3} width="5%" delay={0.3} />
                <RatingBar star={2} width="3%" delay={0.4} />
                <RatingBar star={1} width="2%" delay={0.5} />
              </div>
            </div>

            <div className="flex flex-wrap gap-2">
              {sentimentTags.map((tag, i) => (
                <motion.span
                  key={tag}
                  initial={{ opacity: 0, scale: 0 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ type: "spring", stiffness: 200, delay: i * 0.1 }}
                  className="px-4 py-2 bg-primary/10 text-primary border border-primary/20 rounded-full text-xs font-bold uppercase tracking-wider"
                >
                  {tag}
                </motion.span>
              ))}
            </div>
          </motion.div>

          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6 relative">
             {reviews.map((review, i) => (
               <motion.div
                 key={i}
                 initial={{ opacity: 0, y: 100, rotate: i === 0 ? -5 : i === 2 ? 5 : 0 }}
                 whileInView={{ opacity: 1, y: 0, rotate: 0 }}
                 viewport={{ once: true }}
                 transition={{ duration: 0.8, delay: i * 0.15, ease: [0.22, 1, 0.36, 1] }}
                 whileHover={{ y: -8, scale: 1.02, rotate: 0 }}
                 className={cn(
                   "bg-white p-8 rounded-3xl shadow-sm border border-neutral-100 transition-all duration-300",
                   i === 2 && "sm:col-span-2 mx-auto max-w-md w-full"
                 )}
               >
                 <div className="flex gap-1 text-amber-400 mb-4">
                   {Array.from({ length: review.rating }).map((_, i) => <Star key={i} className="w-4 h-4 fill-current" />)}
                 </div>
                 <p className="text-neutral-700 leading-relaxed mb-6 font-medium italic">"{review.text}"</p>
                 <div className="flex items-center justify-between pt-4 border-t border-neutral-50">
                    <span className="font-bold text-neutral-900">{review.name}</span>
                    <span className="text-xs text-neutral-400 font-bold">{review.date}</span>
                 </div>
               </motion.div>
             ))}
          </div>
        </div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <a 
            href="#"
            className="inline-flex items-center gap-3 px-10 py-5 bg-white border-2 border-neutral-200 text-neutral-900 rounded-full font-black uppercase tracking-widest hover:border-primary hover:text-primary transition-all shadow-xl active:scale-95 group"
          >
            <MessageSquare className="w-5 h-5 group-hover:scale-125 transition-transform" />
            Leave a Review on Google
          </a>
        </motion.div>
      </div>
    </section>
  );
}
