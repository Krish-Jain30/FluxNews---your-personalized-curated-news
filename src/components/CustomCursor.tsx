import { useEffect, useState } from 'react';
import { motion } from 'motion/react';

export default function CustomCursor() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [isHovering, setIsHovering] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const updateMousePosition = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
      if (!isVisible) setIsVisible(true);
    };

    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      
      // Check if the element or any parent has cursor-pointer class or is a clickable element
      const isClickableOrInteractive = !!target.closest(
        'button, a, input, textarea, select, [role="button"], .cursor-pointer, p, h1, h2, h3, h4, h5, h6, span'
      );

      setIsHovering(isClickableOrInteractive);
    };

    const handleMouseLeave = () => setIsVisible(false);
    const handleMouseEnter = () => setIsVisible(true);

    window.addEventListener('mousemove', updateMousePosition);
    window.addEventListener('mouseover', handleMouseOver);
    document.addEventListener('mouseleave', handleMouseLeave);
    document.addEventListener('mouseenter', handleMouseEnter);

    return () => {
      window.removeEventListener('mousemove', updateMousePosition);
      window.removeEventListener('mouseover', handleMouseOver);
      document.removeEventListener('mouseleave', handleMouseLeave);
      document.removeEventListener('mouseenter', handleMouseEnter);
    };
  }, [isVisible]);

  // Don't render on touch devices
  if (typeof window !== 'undefined' && window.matchMedia('(pointer: coarse)').matches) {
    return null;
  }

  return (
    <>
      <style>
        {`
          @media (pointer: fine) {
            * {
              cursor: none !important;
            }
          }
        `}
      </style>
      <motion.div
        className="fixed top-0 left-0 pointer-events-none z-[10000] hidden md:block origin-top-left"
        animate={{
          x: mousePosition.x - 2,
          y: mousePosition.y - 2,
          scale: isHovering ? 0.9 : 1,
          opacity: isVisible ? 1 : 0,
        }}
        transition={{ type: 'spring', stiffness: 1200, damping: 40, mass: 0.02 }}
      >
        {/* Glow effect when hovering */}
        <motion.div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-12 h-12 bg-orange-500/30 rounded-full blur-md"
          animate={{
            scale: isHovering ? 1.5 : 0,
            opacity: isHovering ? 1 : 0
          }}
          transition={{ duration: 0.15 }}
        />
        
        {/* Cursor SVG */}
        <motion.svg 
          xmlns="http://www.w3.org/2000/svg" 
          width="24" 
          height="24" 
          viewBox="0 0 24 24" 
          fill="#f97316" 
          className="drop-shadow-lg relative z-10"
          animate={{
            rotate: isHovering ? -15 : 0,
            scale: isHovering ? 1.1 : 1,
            fill: isHovering ? "rgba(249, 115, 22, 0)" : "rgba(249, 115, 22, 1)",
            stroke: "#f97316",
            strokeWidth: isHovering ? 2 : 0
          }}
          transition={{ duration: 0.1 }}
        >
          <path d="M1 1 L16.5 11.5 L10 13 L6.5 22 Z"/>
        </motion.svg>
      </motion.div>
    </>
  );
}
