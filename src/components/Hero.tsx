import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Terminal, ChevronRight } from 'lucide-react';
import { FaLinkedin, FaGithub, FaInstagram } from 'react-icons/fa';

export default function Hero() {
  const [text, setText] = useState('');
  const fullText = "Initializing systems...\nLoading modules...\nAccess granted.\n\n> Hello, viewers.\n> I'm Pushkar Bari.";

  useEffect(() => {
    let i = 0;
    const timer = setInterval(() => {
      setText(fullText.slice(0, i));
      i++;
      if (i > fullText.length) clearInterval(timer);
    }, 50);
    return () => clearInterval(timer);
  }, []);

  return (
    <section id="hero" className="min-h-screen relative flex items-center justify-center px-6 md:px-24 pt-20 overflow-hidden">

      {/* Background Glows */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-neon-purple/10 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-neon-cyan/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="w-full max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center relative z-10">

        {/* Left: Typography */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="flex flex-col gap-6"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-dark-border bg-dark-card/50 w-fit backdrop-blur-sm">
            <span className="w-2 h-2 rounded-full bg-neon-cyan animate-pulse" />
            <span className="text-xs font-mono text-dark-muted tracking-wider uppercase">System Online</span>
          </div>

          <h1 className="text-5xl md:text-7xl font-black tracking-tight text-dark-text leading-[1.1]">
            PUSHKAR <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-neon-cyan to-neon-purple">
              BARI
            </span>
          </h1>

          <p className="text-lg text-dark-muted max-w-lg leading-relaxed font-light">
            Computer Engineer. Passionate about building high-performance web applications and solving real-world problems through code.
          </p>

          <div className="flex items-center gap-6 mt-4">
            <button className="relative group overflow-hidden px-8 py-4 rounded-lg bg-dark-text text-dark-bg font-bold tracking-wide">
              <span className="relative z-10">Initialize Sequence</span>
              <div className="absolute inset-0 h-full w-full bg-gradient-to-r from-neon-cyan to-neon-purple opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </button>

            <a href="#projects" className="group flex items-center gap-2 text-dark-text font-medium hover:text-neon-cyan transition-colors">
              View Data
              <ChevronRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </a>
          </div>

          <div className="flex items-center gap-5 mt-4">
            <a
              href="https://www.linkedin.com/in/pushkar-bari-4b2340318/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-dark-muted hover:text-neon-cyan hover:-translate-y-1 transition-all duration-300 p-2.5 rounded-full bg-dark-card border border-dark-border shadow-lg hover:shadow-[0_0_15px_rgba(0,242,254,0.3)]"
              aria-label="LinkedIn"
            >
              <FaLinkedin size={22} />
            </a>
            <a
              href="https://github.com/Pushkarbari21"
              target="_blank"
              rel="noopener noreferrer"
              className="text-dark-muted hover:text-neon-cyan hover:-translate-y-1 transition-all duration-300 p-2.5 rounded-full bg-dark-card border border-dark-border shadow-lg hover:shadow-[0_0_15px_rgba(0,242,254,0.3)]"
              aria-label="GitHub"
            >
              <FaGithub size={22} />
            </a>
            <a
              href="https://www.instagram.com/bari_pushkar?igsh=OXR6cjVicXUxOTdt"
              target="_blank"
              rel="noopener noreferrer"
              className="text-dark-muted hover:text-neon-cyan hover:-translate-y-1 transition-all duration-300 p-2.5 rounded-full bg-dark-card border border-dark-border shadow-lg hover:shadow-[0_0_15px_rgba(0,242,254,0.3)]"
              aria-label="Instagram"
            >
              <FaInstagram size={22} />
            </a>
          </div>
        </motion.div>

        {/* Right: Terminal Interface */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="relative perspective-1000"
        >
          <div className="glass-panel rounded-xl overflow-hidden border border-dark-border/50 shadow-2xl transform rotate-y-[-5deg] rotate-x-[5deg] hover:rotate-y-0 hover:rotate-x-0 transition-transform duration-700">
            {/* Terminal Header */}
            <div className="flex items-center px-4 py-3 border-b border-dark-border bg-dark-bg/50">
              <div className="flex gap-2">
                <div className="w-3 h-3 rounded-full bg-red-500/80" />
                <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
                <div className="w-3 h-3 rounded-full bg-green-500/80" />
              </div>
              <div className="mx-auto flex items-center gap-2 text-xs font-mono text-dark-muted">
                <Terminal size={14} />
                <span>pushkar@portfolio:~</span>
              </div>
            </div>

            {/* Terminal Body */}
            <div className="p-6 h-[300px] font-mono text-sm md:text-base text-neon-cyan/90 whitespace-pre-wrap flex flex-col">
              <span className="leading-loose">
                {text}
                <span className="animate-pulse inline-block w-2 h-5 bg-neon-cyan align-middle ml-1" />
              </span>
            </div>
          </div>
        </motion.div>

      </div>

      {/* Scroll Indicator */}
      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-50"
      >
        <span className="text-[10px] font-mono tracking-widest uppercase [writing-mode:vertical-lr]">Scroll</span>
        <div className="w-[1px] h-12 bg-gradient-to-b from-dark-text to-transparent" />
      </motion.div>
    </section>
  );
}
