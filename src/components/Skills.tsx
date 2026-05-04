import { motion } from 'framer-motion';
import { SiC } from 'react-icons/si';
import { FaJava, FaPython, FaHtml5, FaCss3Alt, FaJs, FaReact, FaDatabase } from 'react-icons/fa';

const skills = [
  { icon: SiC, color: 'text-blue-500', name: 'C' },
  { icon: FaJava, color: 'text-red-500', name: 'Java' },
  { icon: FaPython, color: 'text-yellow-500', name: 'Python' },
  { icon: FaHtml5, color: 'text-orange-500', name: 'HTML' },
  { icon: FaCss3Alt, color: 'text-blue-400', name: 'CSS' },
  { icon: FaJs, color: 'text-yellow-400', name: 'JavaScript' },
  { icon: FaReact, color: 'text-cyan-400', name: 'React' },
  { icon: FaDatabase, color: 'text-blue-300', name: 'SQL' },
];

export default function Skills() {
  return (
    <section id="skills" className="min-h-screen relative py-24 px-6 md:px-24 flex items-center">
      <div className="max-w-7xl mx-auto w-full">
        
        <motion.h2 
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="text-4xl md:text-5xl font-black mb-16 text-dark-text tracking-tight text-center"
        >
          Skills
        </motion.h2>

        <div className="flex flex-wrap justify-center gap-12 md:gap-16 relative z-10">
          {skills.map((skill, idx) => {
            const Icon = skill.icon;
            return (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, scale: 0.5 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1, duration: 0.5 }}
                whileHover={{ scale: 1.2, filter: "drop-shadow(0 0 15px currentColor)" }}
                className={`text-7xl md:text-8xl ${skill.color} transition-all duration-300 cursor-crosshair opacity-80 hover:opacity-100`}
                title={skill.name}
              >
                <Icon />
              </motion.div>
            );
          })}
        </div>
        
        {/* Abstract floating elements */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full pointer-events-none -z-10 overflow-hidden">
           <motion.div 
             animate={{ 
               y: [-20, 20, -20],
               rotate: [0, 90, 0]
             }}
             transition={{ repeat: Infinity, duration: 10, ease: "linear" }}
             className="absolute top-1/4 right-1/4 w-32 h-32 border border-neon-cyan/20 rounded-lg transform rotate-45"
           />
           <motion.div 
             animate={{ 
               y: [20, -20, 20],
               rotate: [0, -90, 0]
             }}
             transition={{ repeat: Infinity, duration: 15, ease: "linear" }}
             className="absolute bottom-1/4 left-1/4 w-48 h-48 border border-neon-purple/20 rounded-full"
           />
        </div>

      </div>
    </section>
  );
}
