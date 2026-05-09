import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Clock, MapPin, Navigation, Copy, Check } from 'lucide-react';
import { cn } from '@/src/lib/utils';

export default function Hours() {
  const [isOpen, setIsOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const address = "Plot No. 19, Ganesh Nagar, Swami Vivekananda Nagar, Sambakulam, Madurai – 625007";

  useEffect(() => {
    const checkOpenStatus = () => {
      const now = new Date();
      const currentHour = now.getHours();
      // Open from 12 PM (12) to 11 PM (23)
      setIsOpen(currentHour >= 12 && currentHour < 23);
    };

    checkOpenStatus();
    const interval = setInterval(checkOpenStatus, 60000); // Check every minute
    return () => clearInterval(interval);
  }, []);

  const copyAddress = () => {
    navigator.clipboard.writeText(address);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const dayRows = [
    { day: "Monday", hours: "12:00 PM – 11:00 PM" },
    { day: "Tuesday", hours: "12:00 PM – 11:00 PM" },
    { day: "Wednesday", hours: "12:00 PM – 11:00 PM" },
    { day: "Thursday", hours: "12:00 PM – 11:00 PM" },
    { day: "Friday", hours: "12:00 PM – 11:00 PM" },
    { day: "Saturday", hours: "12:00 PM – 11:00 PM" },
    { day: "Sunday", hours: "12:00 PM – 11:00 PM" },
  ];

  return (
    <section id="location" className="py-24 bg-cream">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          
          {/* Hours Side */}
          <div className="space-y-12">
            <div>
              <div className="flex items-center gap-3 mb-6">
                <div className="p-3 bg-primary/10 rounded-2xl text-primary">
                  <Clock className="w-6 h-6" />
                </div>
                <h2 className="text-4xl font-playfair font-bold">Operating Hours</h2>
              </div>
              
              <div className="flex items-center gap-3 mb-8">
                <div className={cn(
                  "relative w-3 h-3 rounded-full shrink-0",
                  isOpen ? "bg-green-500" : "bg-neutral-400"
                )}>
                  <div className={cn(
                    "absolute inset-0 rounded-full animate-ping opacity-75",
                    isOpen ? "bg-green-500" : "bg-neutral-400"
                  )} />
                </div>
                <span className={cn(
                  "font-bold uppercase tracking-widest text-sm",
                  isOpen ? "text-green-600" : "text-neutral-500"
                )}>
                  {isOpen ? "Open Now" : "Closed Now"} • 12:00 PM – 11:00 PM
                </span>
              </div>

              <div className="space-y-4">
                {dayRows.map((row, i) => (
                  <motion.div
                    key={row.day}
                    initial={{ opacity: 0, x: -40 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: i * 0.1 }}
                    className="flex items-center justify-between py-3 border-b border-neutral-100"
                  >
                    <span className="font-medium text-neutral-600">{row.day}</span>
                    <span className="font-bold text-neutral-900">{row.hours}</span>
                  </motion.div>
                ))}
              </div>
            </div>

            <div className="bg-white p-8 rounded-3xl shadow-sm border border-neutral-100">
               <div className="flex items-start gap-4 mb-6">
                 <div className="p-3 bg-primary/10 rounded-2xl text-primary shrink-0">
                    <MapPin className="w-6 h-6" />
                 </div>
                 <div>
                   <h3 className="text-xl font-bold mb-1">Our Location</h3>
                   <p className="text-neutral-500 text-sm leading-relaxed">{address}</p>
                 </div>
               </div>
               <div className="flex flex-wrap gap-4">
                 <button 
                  onClick={copyAddress}
                  className="px-6 py-3 bg-neutral-50 hover:bg-neutral-100 text-neutral-700 rounded-xl font-bold flex items-center gap-2 transition-all flex-1 min-w-[160px] justify-center"
                 >
                   {copied ? <Check className="w-4 h-4 text-green-500" /> : <Copy className="w-4 h-4 text-primary" />}
                   {copied ? "Copied!" : "Copy Address"}
                 </button>
                 <a 
                  href="https://www.google.com/maps/dir/?api=1&destination=Lara+Coffee+and+Creamery+Madurai"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-6 py-3 bg-primary hover:bg-primary-dark text-white rounded-xl font-bold flex items-center gap-2 transition-all flex-1 min-w-[160px] justify-center"
                 >
                   <Navigation className="w-4 h-4" />
                   Get Directions
                 </a>
               </div>
            </div>
          </div>

          {/* Map Side */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="w-full min-h-[300px] sm:min-h-[400px] lg:h-[600px] rounded-3xl overflow-hidden shadow-2xl border border-neutral-100 bg-neutral-200"
          >
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3930.3470390159!2d78.1342!3d9.9252!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3b00c50f49c5e3d1%3A0x7d6b38c33e21876e!2sLara%20Coffee%20and%20Creamery!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </motion.div>

        </div>
      </div>
    </section>
  );
}
