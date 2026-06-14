import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronDown, MessageCircleQuestion } from 'lucide-react';

const faqs = [
  {
    question: "How does the curation process work?",
    answer: "Our engine processes millions of daily articles across 10,000+ sources. We filter out duplicate narratives, clickbait, and low-reliability sources, leaving only high-signal, impactful stories tailored to your chosen categories."
  },
  {
    question: "Can I customize the news categories?",
    answer: "Absolutely. You can select specific topics (Tech, Design, Global, Startups, Culture, etc.), adjust the tone of delivery, and even filter out specific regions to ensure the daily digest is perfectly aligned with your reading preferences."
  },
  {
    question: "Are the news sources verified?",
    answer: "Yes. Every publisher, network, and independent blog we track undergoes a strict verification process. We evaluate historical accuracy, editorial transparency, and the ratio of signal-to-noise before adding them to our network."
  },
  {
    question: "When is the daily digest delivered?",
    answer: "By default, your personalized digest is delivered beautifully to your email inbox every morning at 7:00 AM your local time. You can adjust the delivery time or opt for real-time web access from your dashboard."
  },
  {
    question: "Is there a completely ad-free experience?",
    answer: "Our core reader philosophy is rooted in distraction-free layouts. We don't display banner ads, pop-ups, or sponsored clickbait. The Premium subscription ensures an entirely native, uninterrupted reading flow."
  }
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="py-24 max-w-4xl mx-auto px-6 overflow-hidden" id="faq">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.6 }}
        className="flex flex-col items-center text-center mb-16"
      >
        <div className="flex items-center gap-3 mb-6 px-4 py-2 rounded-full border border-white/5 bg-white/[0.02] backdrop-blur-md">
          <MessageCircleQuestion className="w-4 h-4 text-neutral-400" />
          <span className="text-xs font-bold text-neutral-400 tracking-[0.2em] uppercase">Common Questions</span>
        </div>
        
        <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tighter text-white mb-6 leading-none">
          Everything You <br />
          <span className="text-neutral-500">Need To Know.</span>
        </h2>
      </motion.div>

      <div className="flex flex-col gap-4">
        {faqs.map((faq, index) => {
          const isOpen = openIndex === index;
          
          return (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className={`rounded-3xl border transition-all duration-500 overflow-hidden ${
                isOpen 
                  ? 'bg-[#0A0A0A] border-orange-500/30 shadow-[0_0_30px_rgba(255,165,0,0.05)]' 
                  : 'bg-[#050505] border-white/5 hover:border-white/15'
              }`}
            >
              <button
                onClick={() => setOpenIndex(isOpen ? null : index)}
                className="w-full flex items-center justify-between p-6 md:p-8 text-left focus:outline-none group"
              >
                <h3 className={`text-lg md:text-xl font-bold tracking-tight pr-8 transition-colors duration-300 ${
                  isOpen ? 'text-white' : 'text-neutral-300 group-hover:text-white'
                }`}>
                  {faq.question}
                </h3>
                <div className={`shrink-0 w-10 h-10 rounded-full flex items-center justify-center transition-all duration-500 ${
                  isOpen ? 'bg-orange-500/20 rotate-180' : 'bg-white/5 group-hover:bg-white/10'
                }`}>
                  <ChevronDown className={`w-5 h-5 transition-colors duration-300 ${
                    isOpen ? 'text-orange-500' : 'text-neutral-400 group-hover:text-white'
                  }`} />
                </div>
              </button>
              
              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                  >
                    <div className="px-6 md:px-8 pb-6 md:pb-8 pt-0 text-neutral-400 leading-relaxed font-medium">
                      {faq.answer}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
