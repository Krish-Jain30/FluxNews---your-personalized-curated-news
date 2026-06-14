import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isVisible, setIsVisible] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      
      // Determine if scrolled passed a threshold
      setIsScrolled(currentScrollY > 50);
      
      // Hide on scroll down, show on scroll up
      if (currentScrollY > lastScrollY && currentScrollY > 100) {
        setIsVisible(false);
        setIsMobileMenuOpen(false); // Close menu if scrolling down
      } else {
        setIsVisible(true);
      }
      
      setLastScrollY(currentScrollY);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [lastScrollY]);

  const scrollTo = (id: string) => {
    setIsMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      const offset = 100;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  const navLinks = [
    { name: 'Features', id: 'features' },
    { name: 'How It Works', id: 'how-it-works' },
    { name: 'FAQ', id: 'faq' }
  ];

  return (
    <>
      <motion.nav 
        initial={{ y: -100 }}
        animate={{ y: isVisible ? 0 : -100 }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-500 ease-out ${
          isScrolled || isMobileMenuOpen
            ? 'py-3 backdrop-blur-3xl bg-[#050505]/95 border-b border-white/10 shadow-xl' 
            : 'py-6 bg-gradient-to-b from-[#050505]/80 to-transparent'
        }`}
      >
        <div className="max-w-[1440px] mx-auto px-6 w-full flex items-center justify-between">
          {/* Logo */}
          <div 
            className="flex items-center gap-3 cursor-pointer group"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          >
            <div className="relative flex items-center justify-center w-8 h-8 rounded-lg overflow-hidden shrink-0 group-hover:scale-105 transition-transform duration-500">
              <div className="absolute inset-0 bg-gradient-to-tr from-orange-600 to-orange-400 rotate-45 scale-110"></div>
              <div className="absolute inset-[2px] bg-[#050505] rounded-md"></div>
              <div className="absolute w-2 h-2 rounded-full bg-orange-500 shadow-[0_0_10px_rgba(249,115,22,0.8)]"></div>
            </div>
            <span className="font-sans font-bold text-xl tracking-tight text-white">FluxNews</span>
          </div>

          {/* Nav Links (Desktop) */}
          <div className="hidden md:flex items-center gap-2 px-2 py-1.5 rounded-full border border-white/5 bg-[#0A0A0A]/40 backdrop-blur-md shadow-inner">
            {navLinks.map((item) => (
              <motion.button
                whileHover={{ backgroundColor: 'rgba(255,255,255,0.05)' }}
                whileTap={{ scale: 0.95 }}
                key={item.name}
                onClick={() => scrollTo(item.id)}
                className="px-5 py-2 text-xs font-bold uppercase tracking-wider text-neutral-400 hover:text-white rounded-full transition-colors duration-300 relative overflow-hidden group"
              >
                <span className="relative z-10">{item.name}</span>
                <div className="absolute inset-x-0 bottom-0 h-0.5 bg-gradient-to-r from-orange-600 to-orange-400 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-center"></div>
              </motion.button>
            ))}
          </div>

          {/* Action & Mobile Toggle */}
          <div className="flex items-center gap-4">
            <Link 
              to="/auth"
              className="hidden md:block relative overflow-hidden group bg-white text-black px-7 py-3 rounded-full text-xs font-bold uppercase tracking-wider transition-all duration-500 hover:shadow-[inset_0_5px_20px_rgba(0,0,0,0.15)] border border-transparent"
            >
              <span className="relative z-20 transition-colors duration-300">Get Started</span>
              <div className="absolute inset-0 w-full h-full bg-gradient-to-t from-gray-200 to-white translate-y-[100%] group-hover:translate-y-0 transition-transform duration-500 ease-in-out z-0 rounded-full"></div>
              <div className="absolute inset-x-0 bottom-0 h-1 bg-orange-500 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 delay-100 z-10 origin-center"></div>
            </Link>
            
            <button 
              className="md:hidden p-2 text-white/70 hover:text-white"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 z-40 bg-[#050505]/95 backdrop-blur-xl md:hidden pt-24 px-6 pb-6 flex flex-col"
          >
            <div className="flex flex-col gap-6 items-center justify-center flex-1">
              {navLinks.map((item) => (
                <button
                  key={item.name}
                  onClick={() => scrollTo(item.id)}
                  className="text-2xl font-bold tracking-tight text-white hover:text-orange-500 transition-colors"
                >
                  {item.name}
                </button>
              ))}
              <Link 
                to="/auth"
                onClick={() => setIsMobileMenuOpen(false)}
                className="mt-8 relative overflow-hidden group bg-white text-black px-8 py-4 rounded-full text-sm font-bold uppercase tracking-wider transition-all duration-500 hover:shadow-[inset_0_5px_20px_rgba(0,0,0,0.15)] block text-center"
              >
                <span className="relative z-20 transition-colors duration-300">Get Started</span>
                <div className="absolute inset-0 w-full h-full bg-gradient-to-t from-gray-200 to-white translate-y-[100%] group-hover:translate-y-0 transition-transform duration-500 ease-in-out z-0 rounded-full"></div>
                <div className="absolute inset-x-0 bottom-0 h-1 bg-orange-500 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 delay-100 z-10 origin-center"></div>
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
