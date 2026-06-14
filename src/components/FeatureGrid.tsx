import { Filter, Compass, Settings2, Zap } from 'lucide-react';
import { motion } from 'motion/react';

export default function FeatureGrid() {
  return (
    <section className="py-24 max-w-[1440px] mx-auto px-6 border-t border-white/5 overflow-hidden" id="how-it-works">
      
      {/* Center Header */}
      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.6 }}
        className="flex flex-col items-center text-center max-w-3xl mx-auto mb-20"
      >
        <h2 className="text-5xl md:text-6xl lg:text-7xl font-bold tracking-tighter text-white mb-6 leading-none">
          How We Curate <br />
          <span className="text-neutral-500">Your Newsletter.</span>
        </h2>
        <p className="text-neutral-400 font-medium text-lg leading-relaxed max-w-xl mx-auto">
          We transform the overwhelming volume of global news into a single, perfectly tailored daily digest in three simple steps.
        </p>
      </motion.div>

      {/* Grid */}
      <div className="grid grid-cols-1 md:grid-cols-4 lg:grid-cols-12 gap-6">
        
        {/* Visual Large Card */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="col-span-1 md:col-span-4 lg:col-span-6 rounded-3xl bg-[#080808] border border-white/5 h-[400px] relative overflow-hidden group hover:border-white/10 transition-all duration-500"
        >
          {/* Abstract filtering visualization */}
          <div className="absolute inset-x-0 top-0 h-[70%] bg-gradient-to-b from-[#111] to-[#080808] flex items-center justify-center overflow-hidden">
            <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]"></div>
            
            <div className="flex flex-wrap justify-center gap-4 px-8 relative z-10 group-hover:scale-105 transition-transform duration-700 w-full max-w-sm">
              {['Tech', 'Design', 'Global', 'Startups', 'Culture'].map((tag, i) => (
                <div key={tag} className="px-4 py-2 rounded-full border border-white/10 bg-black/60 backdrop-blur-md text-sm font-medium text-neutral-300 relative overflow-hidden shadow-lg">
                  <div className="absolute inset-0 bg-gradient-to-r from-orange-600/30 to-orange-400/30 opacity-0 group-hover:opacity-100 transition-opacity duration-500" style={{ transitionDelay: `${i * 100}ms` }}></div>
                  <span className="relative z-10 flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-orange-500 animate-pulse" style={{ animationDelay: `${i * 200}ms` }}></span>
                    {tag}
                  </span>
                </div>
              ))}
            </div>
            
            {/* Filter beams */}
            <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#080808] to-transparent z-20 pointer-events-none"></div>
          </div>

          <div className="absolute bottom-0 inset-x-0 p-8 z-30 flex flex-col justify-end">
            <div className="w-12 h-12 rounded-2xl bg-orange-500/10 border border-orange-500/20 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-500">
              <Filter className="w-6 h-6 text-orange-500" />
            </div>
            <h4 className="text-white font-bold text-2xl tracking-tight mb-2 group-hover:text-orange-400 transition-colors">1. Define Your Lens</h4>
            <p className="text-neutral-400 text-sm font-medium max-w-md">Select your preferred topics, regions, and tone from over 10,000 trusted sources worldwide.</p>
          </div>
        </motion.div>

        {/* Action/Stat Card */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="col-span-1 md:col-span-2 lg:col-span-3 rounded-3xl bg-gradient-to-br from-[#110A05] to-[#0A0500] border border-orange-500/10 p-8 flex flex-col justify-between h-[400px] hover:border-orange-500/30 transition-all duration-500 group relative overflow-hidden"
        >
          {/* Background effects */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-orange-600/10 rounded-full blur-[60px] group-hover:bg-orange-600/20 transition-colors duration-700 pointer-events-none" />
          <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')] opacity-10 mix-blend-overlay"></div>

          <div className="relative z-10">
            <div className="w-12 h-12 rounded-2xl bg-orange-500/10 border border-orange-500/20 flex items-center justify-center mb-8 group-hover:scale-110 group-hover:rotate-12 transition-transform duration-500">
              <Settings2 className="w-6 h-6 text-orange-500" />
            </div>
            
            <div className="text-3xl font-bold tracking-tight text-white mb-3 leading-tight drop-shadow-md">2. Signal <br/> Over Noise</div>
            <p className="text-neutral-400 text-sm font-medium leading-relaxed group-hover:text-neutral-300 transition-colors">
              Our secure curation engine processes millions of articles, filtering for strict relevance and high credibility.
            </p>
          </div>

          <div className="mt-8 relative z-10 bg-black/40 p-4 rounded-2xl border border-white/5 backdrop-blur-sm">
            <div className="flex justify-between items-center mb-3">
              <span className="text-xs font-bold text-neutral-400 uppercase tracking-widest flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse"></span>
                Processing
              </span>
              <span className="text-xs font-bold text-orange-400 font-mono tracking-wider text-glow">85%</span>
            </div>
            <div className="h-1.5 w-full bg-neutral-900 rounded-full overflow-hidden shadow-inner">
               <motion.div 
                 initial={{ width: 0 }}
                 whileInView={{ width: "85%" }}
                 viewport={{ once: true }}
                 transition={{ duration: 1.5, delay: 0.6, ease: "easeOut" }}
                 className="h-full bg-gradient-to-r from-orange-600 to-orange-400 rounded-full relative overflow-hidden"
               >
                 <div className="absolute inset-0 bg-white/20 animate-[shimmer_1s_infinite]"></div>
               </motion.div>
            </div>
          </div>
        </motion.div>

        {/* Abstract Component */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="col-span-1 md:col-span-2 lg:col-span-3 rounded-3xl bg-[#080808] border border-white/5 p-8 flex flex-col justify-between h-[400px] relative overflow-hidden group hover:border-white/10 transition-colors"
        >
          <div className="absolute inset-0 bg-gradient-to-t from-orange-600/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
          
          <div className="flex-1 flex items-center justify-center relative mt-4">
            <div className="absolute w-[200px] h-[200px] bg-white/5 rounded-full blur-[40px] group-hover:bg-orange-500/10 transition-colors duration-700" />
            
            {/* Newsletter Envelop visual */}
            <div className="relative z-10 w-28 h-20 group-hover:-translate-y-4 transition-transform duration-700 ease-out">
              {/* Back flap */}
              <div className="absolute inset-0 bg-neutral-800 rounded-lg transform skew-x-6 origin-bottom-right rotate-[10deg] border border-white/10 group-hover:rotate-[15deg] transition-all duration-500"></div>
              {/* Main envelope body */}
              <div className="absolute inset-0 bg-[#111] rounded-lg border border-white/20 backdrop-blur-md shadow-2xl flex items-center justify-center overflow-hidden">
                <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-orange-600 to-orange-400"></div>
                <div className="flex flex-col gap-2 w-full px-4">
                  <div className="h-1.5 w-3/4 bg-white/20 rounded-full"></div>
                  <div className="h-1.5 w-1/2 bg-white/10 rounded-full"></div>
                  <div className="h-1.5 w-2/3 bg-white/10 rounded-full"></div>
                </div>
              </div>
              {/* Sparkles */}
              <Zap className="absolute -top-4 -right-4 w-6 h-6 text-orange-400 opacity-0 group-hover:opacity-100 group-hover:scale-125 transition-all duration-500 delay-200 fill-orange-400/20" />
            </div>
            
            {/* Sending line orbit */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-48 border border-dashed border-white/5 rounded-full animate-[spin_20s_linear_infinite]">
              <div className="absolute top-0 left-1/2 w-2 h-2 bg-neutral-500 rounded-full shadow-[0_0_10px_rgba(255,255,255,0.5)]"></div>
            </div>
          </div>

          <div className="relative z-10 text-center mt-auto pt-6 border-t border-white/5">
            <h4 className="text-white font-bold text-2xl tracking-tight mb-2">3. Daily Delivery</h4>
            <div className="text-xs font-bold uppercase tracking-widest text-neutral-400 group-hover:text-orange-400 transition-colors">Direct to your inbox</div>
          </div>
        </motion.div>

      </div>

    </section>
  );
}
