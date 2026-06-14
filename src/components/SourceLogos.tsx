import { BookOpen, Newspaper, Radio, Rss, Globe2 } from 'lucide-react';
import { motion } from 'motion/react';

export default function SourceLogos() {
  const sources = [
    { name: 'WorldWide News', icon: Globe2 },
    { name: 'Tech Chronicles', icon: Radio },
    { name: 'Daily Insight', icon: Newspaper },
    { name: 'Global RSS', icon: Rss },
    { name: 'The Local Story', icon: BookOpen },
  ];

  return (
    <div className="w-full border-y border-white/5 py-8 mt-12 bg-[#050505]/50 backdrop-blur-sm relative z-20">
      <div className="max-w-[1440px] mx-auto px-6 overflow-hidden">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-8">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="text-xs text-neutral-500 uppercase tracking-widest font-bold shrink-0"
          >
            Featured Sources
          </motion.div>
          
          <div className="flex items-center gap-12 sm:gap-20 opacity-50 grayscale hover:grayscale-0 hover:opacity-100 transition-all duration-500 overflow-x-auto no-scrollbar w-full">
            {sources.map((source, idx) => (
              <motion.div 
                key={idx} 
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1, duration: 0.5 }}
                className="flex items-center gap-2 shrink-0 group hover:cursor-pointer"
              >
                <source.icon className="w-5 h-5 group-hover:text-orange-500 transition-colors" />
                <span className="font-serif italic font-bold text-lg tracking-tight group-hover:text-white transition-colors">{source.name}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
