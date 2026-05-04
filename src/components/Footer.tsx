import { FaGithub, FaLinkedin } from 'react-icons/fa';
import { ArrowUp } from 'lucide-react';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative py-12 px-6 border-t border-dark-border bg-dark-bg/50 backdrop-blur-md">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">

        <div className="flex flex-col items-center md:items-start gap-2">
          <div className="text-xl font-black tracking-tighter text-white">
            Pushkar's<span className="text-neon-cyan">.</span>Portfolio
          </div>
          <p className="text-xs font-mono text-dark-muted">
            © {new Date().getFullYear()} All rights reserved. System v1.0.0
          </p>
        </div>

        <div className="flex items-center gap-6">
          <a href="https://github.com/Pushkarbari21" target="_blank" rel="noopener noreferrer" className="text-dark-muted hover:text-white hover:-translate-y-1 transition-all">
            <FaGithub size={20} />
          </a>
          <a href="https://www.linkedin.com/in/pushkar-bari-4b2340318/" target="_blank" rel="noopener noreferrer" className="text-dark-muted hover:text-neon-purple hover:-translate-y-1 transition-all">
            <FaLinkedin size={20} />
          </a>
        </div>

        <button
          onClick={scrollToTop}
          className="group flex items-center gap-2 text-xs font-mono text-dark-muted hover:text-white transition-colors"
        >
          <span className="uppercase tracking-widest">Back to top</span>
          <div className="p-2 border border-dark-border rounded-full group-hover:border-neon-cyan group-hover:bg-neon-cyan/10 transition-colors">
            <ArrowUp size={14} className="group-hover:-translate-y-1 transition-transform" />
          </div>
        </button>

      </div>
    </footer>
  );
}
