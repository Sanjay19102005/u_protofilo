import React, { useState, useEffect, useRef, useCallback } from 'react';
import { motion, useScroll, useSpring, useTransform } from 'framer-motion';

const sections = [
  { id: 'hero', label: 'Home' },
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Experience' },
  { id: 'connect', label: 'Contact' }
];

const RightDragNav: React.FC = () => {
  const [activeSection, setActiveSection] = useState('hero');
  const [isDragging, setIsDragging] = useState(false);
  const trackRef = useRef<HTMLDivElement>(null);
  
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  const handleDrag = useCallback((e: MouseEvent) => {
    if (!isDragging || !trackRef.current) return;
    
    const rect = trackRef.current.getBoundingClientRect();
    const y = e.clientY - rect.top;
    const progress = Math.max(0, Math.min(1, y / rect.height));
    
    const targetScroll = progress * (document.documentElement.scrollHeight - window.innerHeight);
    window.scrollTo({ top: targetScroll, behavior: 'auto' });
  }, [isDragging]);

  const stopDragging = useCallback(() => {
    setIsDragging(false);
    document.body.style.userSelect = '';
    document.body.style.cursor = '';
  }, []);

  const startDragging = (e: React.MouseEvent) => {
    setIsDragging(true);
    document.body.style.userSelect = 'none';
    document.body.style.cursor = 'ns-resize';
    
    // Initial jump to position
    const rect = trackRef.current?.getBoundingClientRect();
    if (rect) {
      const y = e.clientY - rect.top;
      const progress = Math.max(0, Math.min(1, y / rect.height));
      const targetScroll = progress * (document.documentElement.scrollHeight - window.innerHeight);
      window.scrollTo({ top: targetScroll, behavior: 'auto' });
    }
  };

  useEffect(() => {
    if (isDragging) {
      window.addEventListener('mousemove', handleDrag);
      window.addEventListener('mouseup', stopDragging);
    } else {
      window.removeEventListener('mousemove', handleDrag);
      window.removeEventListener('mouseup', stopDragging);
    }
    return () => {
      window.removeEventListener('mousemove', handleDrag);
      window.removeEventListener('mouseup', stopDragging);
    };
  }, [isDragging, handleDrag, stopDragging]);

  useEffect(() => {
    const handleScroll = () => {
      const sectionElements = sections.map(s => document.getElementById(s.id));
      const scrollPosition = window.scrollY + window.innerHeight / 3;

      for (let i = sectionElements.length - 1; i >= 0; i--) {
        const el = sectionElements[i];
        if (el && scrollPosition >= el.offsetTop) {
          setActiveSection(sections[i].id);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="fixed right-6 top-1/2 z-50 h-[300px] w-12 -translate-y-1/2 flex flex-col items-center justify-between group">
      {/* Interaction Track */}
      <div 
        ref={trackRef}
        className="absolute right-0 top-0 h-full w-full cursor-ns-resize"
        onMouseDown={startDragging}
      />

      {/* Visual Track */}
      <div className="absolute right-2 top-0 h-full w-[2px] bg-white/10 rounded-full overflow-hidden">
        <motion.div 
          style={{ height: useTransform(smoothProgress, [0, 1], ['0%', '100%']) }}
          className="w-full bg-gradient-to-b from-cyan-electric via-purple-500 to-pink-500 shadow-[0_0_10px_rgba(6,182,212,0.5)]"
        />
      </div>

      {/* Section Indicators */}
      <div className="flex flex-col gap-8 items-end w-full pr-4">
        {sections.map((section) => (
          <div
            key={section.id}
            className="relative flex items-center group/item cursor-pointer"
            onClick={() => scrollToSection(section.id)}
          >
            {/* Label */}
            <span className={`
              absolute right-8 text-xs font-medium tracking-widest uppercase transition-all duration-300 opacity-0 group-hover:opacity-100 group-hover/item:translate-x-0 translate-x-2
              ${activeSection === section.id ? 'text-cyan-electric opacity-100' : 'text-white/40'}
            `}>
              {section.label}
            </span>
            
            {/* Dot */}
            <div className={`
              w-2 h-2 rounded-full transition-all duration-300
              ${activeSection === section.id 
                ? 'bg-cyan-electric scale-150 shadow-[0_0_8px_#06b6d4]' 
                : 'bg-white/20 hover:bg-white/50'}
            `} />
          </div>
        ))}
      </div>

      {/* Drag Handle */}
      <motion.div
        style={{ 
          top: useTransform(smoothProgress, [0, 1], ['0%', '100%']),
          y: '-50%'
        }}
        className={`
          absolute right-0 w-6 h-6 flex items-center justify-center pointer-events-none transition-transform duration-200
          ${isDragging ? 'scale-125' : 'scale-100 group-hover:scale-110'}
        `}
      >
        <div className="w-4 h-4 rounded-full border-2 border-white/50 bg-obsidian shadow-lg" />
        <div className="absolute w-1 h-1 bg-white rounded-full" />
      </motion.div>
    </div>
  );
};

export default RightDragNav;
