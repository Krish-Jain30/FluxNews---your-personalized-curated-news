import { ArrowRight, Globe } from 'lucide-react';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';

export default function Hero() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15, delayChildren: 0.2 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } }
  };

  return (
    <section className="relative min-h-[90vh] flex items-center pt-24 pb-12 overflow-hidden">
      {/* Background Glow Effects */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 2 }}
        className="absolute top-0 right-0 w-[50vw] h-[80vh] bg-gradient-to-bl from-orange-600/40 via-orange-500/10 to-transparent blur-[120px] rounded-full pointer-events-none" 
      />
      <motion.div 
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 2.5, ease: "easeOut" }}
        className="absolute top-1/4 right-[10%] w-[30vw] h-[30vw] bg-orange-500/30 blur-[140px] rounded-full pointer-events-none mix-blend-screen" 
      />

      {/* Very faint background typography typical of the style */}
      <motion.div 
        initial={{ opacity: 0, y: 100 }}
        animate={{ opacity: 0.05, y: 0 }}
        transition={{ duration: 1.5, delay: 0.5, ease: "easeOut" }}
        className="absolute bottom-0 left-0 right-0 overflow-hidden pointer-events-none select-none -z-10 flex items-end justify-start"
      >
        <h1 className="text-[25vw] font-bold leading-none tracking-tighter m-0 p-0 text-white translate-y-1/4">NEWS</h1>
      </motion.div>

      <div className="max-w-[1440px] mx-auto px-6 w-full grid grid-cols-1 lg:grid-cols-2 gap-12 relative z-10">
        
        {/* Left Content */}
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="flex flex-col justify-center"
        >
          
          <motion.div variants={itemVariants} className="flex items-center gap-2 mb-8 text-neutral-400">
            <Globe className="w-4 h-4 text-orange-500" />
            <span className="text-xs uppercase tracking-widest border-l border-neutral-800 pl-3 font-semibold text-neutral-300">Global sources curated for your interests.</span>
          </motion.div>

          <motion.h1 variants={itemVariants} className="text-6xl md:text-7xl lg:text-[6rem] leading-[1.05] tracking-tighter font-bold text-white mb-6">
            News Crafted <br className="hidden md:block" />
            for You <br className="hidden md:block" />
            Not <span className="font-serif italic font-medium text-orange-400">Algorithms</span>
          </motion.h1>

          <motion.p variants={itemVariants} className="text-lg md:text-xl text-neutral-400 max-w-xl mb-12 font-medium">
            We create clear, intuitive, and accessible daily digests shaped by real human interests, specific topics, and origins you choose.
          </motion.p>

          <motion.div variants={itemVariants} className="flex flex-col sm:flex-row items-center gap-6">
            <Link 
              to="/auth"
              className="w-full sm:w-auto bg-white text-black rounded-full py-2 pr-6 pl-2 flex items-center gap-3 transition-all duration-500 group relative overflow-hidden border border-transparent hover:shadow-[inset_0_5px_20px_rgba(0,0,0,0.15)]"
            >
              <div className="absolute inset-0 w-full h-full bg-gradient-to-t from-gray-200 to-white translate-y-[100%] group-hover:translate-y-0 transition-transform duration-500 ease-in-out z-0 rounded-full"></div>
              <div className="absolute inset-x-0 bottom-0 h-1 bg-orange-500 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 delay-100 z-10 origin-center"></div>

              <div className="bg-[#050505] group-hover:bg-orange-600 text-white rounded-full w-10 h-10 flex items-center justify-center transition-colors duration-500 relative z-20 overflow-hidden">
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" />
              </div>
              <span className="font-bold text-sm tracking-wide uppercase relative z-20 transition-all duration-300">Get started</span>
            </Link>
            
            <div className="flex items-center gap-4">
              <div className="flex -space-x-3">
                {[1, 2, 3].map((i) => (
                  <div key={i} className={`w-10 h-10 rounded-full border-2 border-[#050505] bg-neutral-800 bg-cover bg-center`} style={{ backgroundImage: `url(https://i.pravatar.cc/100?img=${i + 10})` }}></div>
                ))}
              </div>
              <div className="text-sm text-neutral-400">
                <strong className="text-white font-bold block">10k+ Readers</strong>
                Daily Curated
              </div>
            </div>
          </motion.div>

          {/* Stats Bar */}
          <motion.div variants={itemVariants} className="flex items-center gap-8 mt-20 pt-8 border-t border-white/10">
            <div>
              <div className="text-4xl font-sans text-white mb-1 font-bold tracking-tight">150+ <span className="text-orange-500 text-lg align-top">*</span></div>
              <div className="text-xs text-neutral-500 uppercase tracking-widest font-bold">Countries Covered</div>
            </div>
            <div className="w-px h-12 bg-white/10"></div>
            <div>
              <div className="text-4xl font-sans text-white mb-1 font-bold tracking-tight">98% <span className="text-orange-500 text-lg align-top">*</span></div>
              <div className="text-xs text-neutral-500 uppercase tracking-widest font-bold">Story Relevance</div>
            </div>
          </motion.div>
        </motion.div>

        {/* Right side - Abstract news composition */}
        <motion.div 
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1.2, ease: "easeOut", delay: 0.3 }}
          className="hidden lg:flex items-center justify-center relative h-full w-full min-h-[500px]"
        >
          {/* Base ambient glow */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-[120%] bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-orange-600/10 via-orange-900/5 to-transparent blur-3xl opacity-70 pointer-events-none"></div>

          <div className="relative w-full max-w-[340px] xl:max-w-[380px] aspect-[4/5] flex items-center justify-center -rotate-2 group">
            
            {/* Background floating card */}
            <div className="absolute inset-0 bg-[#0A0A0A] border border-white/5 rounded-3xl translate-x-8 translate-y-8 -rotate-6 shadow-[0_0_50px_rgba(0,0,0,0.5)] transition-transform duration-700 group-hover:translate-x-12 group-hover:translate-y-10 group-hover:-rotate-3"></div>
            
            {/* Middle floating card */}
            <div className="absolute inset-0 bg-[#111111] border border-white/10 rounded-3xl translate-x-4 translate-y-4 -rotate-3 shadow-2xl transition-transform duration-700 group-hover:translate-x-6 group-hover:translate-y-5 group-hover:-rotate-1"></div>

            {/* Main prominent card */}
            <div className="absolute inset-0 bg-[#050505] border border-white/15 rounded-3xl overflow-hidden shadow-2xl flex flex-col transition-transform duration-700 group-hover:scale-[1.02] group-hover:rotate-1">
              <div className="absolute inset-0 bg-gradient-to-br from-orange-500/5 to-transparent pointer-events-none"></div>
              <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')] opacity-10 mix-blend-overlay pointer-events-none"></div>

              {/* Fake news article header */}
              <div className="px-6 py-5 border-b border-white/5 relative z-10 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-orange-500 animate-pulse"></div>
                  <span className="text-[10px] font-bold text-neutral-400 uppercase tracking-widest">Curated Digest</span>
                </div>
                <div className="text-[10px] font-bold text-neutral-500 font-mono">07:00 AM</div>
              </div>

              {/* Fake news content */}
              <div className="px-6 py-6 relative z-10 flex-1 flex flex-col gap-6">
                {/* News Image Placeholder */}
                <div className="w-full h-[140px] rounded-2xl bg-[#111] relative overflow-hidden group/img border border-white/5">
                  <img src="https://images.unsplash.com/photo-1508921340878-ba53e1f016ec?auto=format&fit=crop&q=80" className="w-full h-full object-cover opacity-60 grayscale group-hover/img:grayscale-0 group-hover/img:opacity-100 group-hover/img:scale-110 transition-all duration-700" alt="News snippet" />
                  <div className="absolute bottom-3 left-3 px-2 py-1 bg-black/60 backdrop-blur-md rounded border border-white/10 text-[9px] font-bold text-white uppercase tracking-wider">Global Tech</div>
                </div>

                {/* Headline and text */}
                <div className="space-y-4">
                  <h4 className="text-xl font-bold text-white tracking-tight leading-snug drop-shadow-md">
                    The Evolution of Automated Curation in Modern Media
                  </h4>
                  <div className="space-y-2.5 pt-1">
                    <div className="w-full h-1.5 bg-white/[0.08] rounded-full"></div>
                    <div className="w-5/6 h-1.5 bg-white/[0.08] rounded-full"></div>
                    <div className="w-4/6 h-1.5 bg-white/[0.08] rounded-full"></div>
                  </div>
                </div>
              </div>
              
              {/* Footer */}
              <div className="px-6 py-5 mt-auto border-t border-white/5 bg-white/[0.02]">
                <div className="flex items-center justify-between">
                  <div className="flex -space-x-2">
                    <div className="w-6 h-6 rounded-full border border-black bg-neutral-800 flex items-center justify-center text-[9px] font-bold text-neutral-300">T</div>
                    <div className="w-6 h-6 rounded-full border border-black bg-neutral-700 flex items-center justify-center text-[9px] font-bold text-neutral-300">W</div>
                    <div className="w-6 h-6 rounded-full border border-black bg-orange-900 flex items-center justify-center text-[9px] font-bold text-orange-500">+4</div>
                  </div>
                  <div className="text-[10px] font-bold text-orange-500 uppercase tracking-wider flex items-center gap-1 group-hover:gap-2 transition-all cursor-pointer">
                    Read Story <span>&rarr;</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
