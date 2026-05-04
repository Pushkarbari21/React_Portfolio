import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Home, User, Briefcase, Code, Terminal, Mail } from 'lucide-react';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

const navItems = [
  { id: 'hero', icon: Home, label: 'Home' },
  { id: 'about', icon: User, label: 'About' },
  { id: 'experience', icon: Briefcase, label: 'Experience' },
  { id: 'projects', icon: Code, label: 'Projects' },
  { id: 'skills', icon: Terminal, label: 'Skills' },
  { id: 'contact', icon: Mail, label: 'Contact' },
];

export default function Navigation() {
  const [activeSection, setActiveSection] = useState('hero');

  useEffect(() => {
    const handleScroll = () => {
      const sections = navItems.map(item => document.getElementById(item.id));
      const scrollPosition = window.scrollY + window.innerHeight / 3;

      for (let i = sections.length - 1; i >= 0; i--) {
        const section = sections[i];
        if (section && section.offsetTop <= scrollPosition) {
          setActiveSection(section.id);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll(); // Init
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const section = document.getElementById(id);
    if (section) {
      // Offset for the sticky navbar height (approx 80px)
      const y = section.getBoundingClientRect().top + window.scrollY - 80;
      window.scrollTo({
        top: y,
        behavior: 'smooth',
      });
    }
  };

  return (
    <motion.nav 
      initial={{ opacity: 0, y: -50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className="sticky top-0 z-50 flex flex-row justify-center gap-2 sm:gap-6 p-3 glass-panel bg-dark-bg/90 backdrop-blur-md border-b border-dark-border w-full"
    >
      {navItems.map((item) => {
        const Icon = item.icon;
        const isActive = activeSection === item.id;
        
        return (
          <button
            key={item.id}
            onClick={() => scrollToSection(item.id)}
            className={twMerge(
              clsx(
                "group relative flex items-center justify-center p-3 rounded-full transition-all duration-300",
                isActive 
                  ? "bg-neon-cyan/20 text-neon-cyan shadow-[0_0_15px_rgba(0,242,254,0.3)]" 
                  : "text-dark-muted hover:text-dark-text hover:bg-dark-card"
              )
            )}
            aria-label={item.label}
          >
            <Icon size={20} />
            
            {/* Tooltip */}
            <span className="absolute top-full mt-2 px-2 py-1 bg-dark-card border border-dark-border text-xs rounded opacity-0 -translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all pointer-events-none whitespace-nowrap">
              {item.label}
            </span>
          </button>
        );
      })}
    </motion.nav>
  );
}
