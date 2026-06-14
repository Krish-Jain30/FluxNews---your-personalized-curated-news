import { CheckCircle2, Newspaper, Globe2, Sparkles, ArrowUpRight } from 'lucide-react';
import { motion } from 'motion/react';

export default function CurationSection() {
  return (
    <section className="py-24 max-w-[1440px] mx-auto px-6 overflow-hidden" id="features">
      
      {/* Section Header */}
      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.6 }}
        className="flex flex-col items-center text-center mb-20"
      >
        <div className="flex items-center gap-3 mb-6 px-4 py-2 rounded-full border border-orange-500/20 bg-orange-500/10 backdrop-blur-md">
          <Sparkles className="w-4 h-4 text-orange-500" />
          <span className="text-xs font-bold text-orange-500 tracking-[0.2em] uppercase">Why Choose Us</span>
        </div>
        
        <h2 className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tighter text-white mb-6 leading-none drop-shadow-lg">
          Curate The News <br className="hidden md:block" />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-orange-600">That Truly Matters</span>
        </h2>
        <p className="text-neutral-400 font-medium text-lg max-w-2xl mx-auto">
          We bring together vast local publishers, major networks, and niche blogs to craft bold, thoughtful digital digests made with care and curiosity.
        </p>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        
        {/* Left Side: Visual / Abstract Card */}
        <motion.div 
          initial={{ opacity: 0, x: -20, scale: 0.95 }}
          whileInView={{ opacity: 1, x: 0, scale: 1 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="lg:col-span-4 min-h-[500px] lg:min-h-[600px] rounded-[2.5rem] bg-[#050505] border border-white/5 relative overflow-hidden group hover:border-white/10 transition-colors duration-500"
        >
          {/* Background Glow */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-orange-600/10 rounded-full blur-[80px] group-hover:bg-orange-600/20 transition-colors duration-700 pointer-events-none z-0" />
          
          {/* Image */}
          <div className="absolute inset-0 z-0">
            <img 
              src="https://images.unsplash.com/photo-1495020689067-958852a7765e?auto=format&fit=crop&q=80" 
              className="w-full h-full object-cover opacity-50 group-hover:opacity-70 group-hover:scale-105 transition-all duration-1000 grayscale group-hover:grayscale-0"
              alt="Editorial presentation"
            />
          </div>
          
          {/* Gradients */}
          <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-[#050505]/70 to-transparent z-10" />
          <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')] opacity-20 mix-blend-overlay z-10 pointer-events-none"></div>
          
          {/* Top Info */}
          <div className="absolute top-8 left-8 right-8 flex justify-between items-start z-20">
            <div className="px-4 py-2 rounded-full border border-white/10 bg-white/5 backdrop-blur-md flex items-center gap-2">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-orange-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-orange-500"></span>
              </span>
              <span className="text-[10px] font-bold text-white uppercase tracking-widest">Live Feed</span>
            </div>
            <div className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center bg-white/5 backdrop-blur-md cursor-pointer hover:bg-white/10 transition-colors">
              <ArrowUpRight className="w-5 h-5 text-white/50 group-hover:text-white transition-colors" />
            </div>
          </div>
          
          {/* Bottom Content */}
          <div className="absolute inset-x-0 bottom-0 p-8 z-20 flex flex-col justify-end">
            <div className="w-12 h-12 rounded-2xl bg-orange-500/10 border border-orange-500/20 flex items-center justify-center mb-6 group-hover:-translate-y-2 group-hover:scale-110 transition-transform duration-500 backdrop-blur-lg">
              <Newspaper className="w-6 h-6 text-orange-400" />
            </div>
            <h3 className="text-3xl lg:text-4xl font-bold tracking-tight text-white mb-3 leading-tight drop-shadow-md">
              A Canvas For <br/>
              <span className="text-neutral-400 font-medium">Curation</span>
            </h3>
            <p className="text-neutral-400 text-sm font-medium mb-8 leading-relaxed max-w-[280px] group-hover:text-neutral-300 transition-colors">
              We turn the chaotic noise of global news into a serene, distraction-free reading experience that respects your time.
            </p>
            
            <div className="bg-[#0A0A0A]/80 backdrop-blur-xl border border-white/10 rounded-2xl p-5 shadow-2xl">
              <div className="flex justify-between items-center mb-3">
                <span className="text-[10px] font-bold uppercase tracking-widest text-neutral-400">Processing Sources</span>
                <span className="text-[10px] font-bold uppercase tracking-widest text-orange-400 animate-pulse">Filtering Noise...</span>
              </div>
              <div className="h-1.5 w-full bg-black rounded-full overflow-hidden shadow-inner border border-white/5">
                <motion.div 
                  initial={{ width: 0 }}
                  whileInView={{ width: "85%" }}
                  viewport={{ once: true }}
                  transition={{ duration: 2.5, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
                  className="h-full bg-gradient-to-r from-orange-600 to-orange-400 rounded-full relative"
                >
                  <div className="absolute inset-0 bg-white/20 animate-[shimmer_1.5s_infinite]"></div>
                </motion.div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Right Side: Content grid */}
        <div className="lg:col-span-8 grid grid-cols-1 md:grid-cols-2 gap-6">
          
          {/* Card 1 */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="md:col-span-2 bg-[#080808] border border-white/5 rounded-[2.5rem] p-8 lg:p-12 flex flex-col justify-center relative overflow-hidden group hover:border-white/10 transition-colors duration-500"
          >
            <div className="absolute right-0 top-0 w-64 h-64 bg-white/5 rounded-full blur-[80px] group-hover:bg-white/10 transition-colors duration-700 pointer-events-none" />
            
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-8 relative z-10">
              <div className="w-16 h-16 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center shrink-0 group-hover:rotate-12 transition-transform duration-500">
                <Globe2 className="w-8 h-8 text-neutral-300 group-hover:text-white transition-colors" />
              </div>
              <div>
                <h3 className="text-3xl lg:text-4xl font-bold tracking-tight text-white mb-3">Global Reach. Local Depth.</h3>
                <p className="text-neutral-400 font-medium leading-relaxed max-w-xl text-lg">
                  Access over <strong className="text-white">10,000 verified sources</strong> spanning 12 distinct categories worldwide, ensuring you never miss the stories that matter.
                </p>
              </div>
            </div>
          </motion.div>

          {/* Card 2 */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="bg-[#080808] border border-white/5 rounded-[2.5rem] p-8 lg:p-10 flex flex-col justify-between h-[340px] hover:border-white/10 transition-colors duration-500 relative group overflow-hidden"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-transparent to-white/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
            <div>
              <div className="text-5xl font-bold tracking-tighter text-white mb-2 group-hover:scale-105 origin-left transition-transform duration-500">300+</div>
              <div className="text-xs font-bold text-neutral-500 uppercase tracking-widest">Filters Applied</div>
            </div>
            
            <div className="grid grid-cols-2 gap-y-4 text-neutral-400 text-sm font-medium z-10">
              <div className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-orange-500"/> Topics</div>
              <div className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-orange-500"/> Origin</div>
              <div className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-orange-500"/> Language</div>
              <div className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-orange-500"/> Tone</div>
            </div>

            <motion.button 
              whileTap={{ scale: 0.95 }}
              className="w-full relative overflow-hidden group/btn bg-white text-black rounded-full py-4 text-xs font-bold uppercase tracking-wider transition-all duration-500 hover:shadow-[inset_0_5px_20px_rgba(0,0,0,0.15)] z-10"
            >
              <span className="relative z-20 transition-colors duration-300">Start Curating</span>
              <div className="absolute inset-0 w-full h-full bg-gradient-to-t from-gray-200 to-white translate-y-[100%] group-hover/btn:translate-y-0 transition-transform duration-500 ease-in-out z-0"></div>
              <div className="absolute inset-x-0 bottom-0 h-1 bg-orange-500 transform scale-x-0 group-hover/btn:scale-x-100 transition-transform duration-500 delay-100 z-10 origin-center"></div>
            </motion.button>
          </motion.div>

          {/* Card 3 */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="bg-gradient-to-br from-[#110A05] to-[#0A0500] border border-orange-500/10 rounded-[2.5rem] p-8 lg:p-10 relative overflow-hidden group h-[340px] hover:border-orange-500/30 transition-colors duration-500"
          >
            <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')] opacity-10 mix-blend-overlay"></div>
            
            <div className="relative z-10 flex justify-between items-start mb-12">
              <div className="text-xs font-bold tracking-[0.2em] text-orange-500 uppercase flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-orange-500 animate-pulse"></span>
                Live Data
              </div>
              <div className="text-xs font-bold text-orange-500/50 tracking-widest font-mono">01/04</div>
            </div>

            <div className="relative z-10 mt-auto">
              <div className="text-6xl font-bold tracking-tighter text-white mb-4 drop-shadow-md group-hover:scale-105 origin-left transition-transform duration-500">45M+</div>
              <div className="text-sm font-medium text-neutral-400 group-hover:text-neutral-300 transition-colors leading-relaxed">Articles processed and delivered seamlessly to your inbox every single day.</div>
            </div>

            {/* Decorative elements */}
            <div className="absolute -bottom-10 -right-10 w-48 h-48 bg-orange-600/20 rounded-full blur-3xl group-hover:bg-orange-600/30 transition-colors duration-700 pointer-events-none" />
          </motion.div>

        </div>
      </div>
    </section>
  );
}

