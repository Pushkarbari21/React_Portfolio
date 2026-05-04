import { motion } from 'framer-motion';

const timelineData = [
  {
    year: 'Jan 2026 - June 2026',
    role: 'Campus Mantri',
    company: 'GeeksforGeeks',
    description: 'Promoted coding culture, organized technical events, and guided students on coding practices.',
    tech: ['Leadership', 'Event Management', 'Community Building']
  }
];

export default function Experience() {
  return (
    <section id="experience" className="min-h-screen relative py-24 px-6 md:px-24">
      <div className="max-w-4xl mx-auto relative">
        
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-4xl md:text-5xl font-black mb-16 text-center text-dark-text tracking-tight"
        >
          Experience
        </motion.h2>

        {/* Timeline Line */}
        <div className="absolute left-[20px] md:left-[50%] top-32 bottom-0 w-[2px] bg-dark-border" />
        
        <div className="space-y-12">
          {timelineData.map((item, index) => {
            const isEven = index % 2 === 0;
            return (
              <motion.div 
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: index * 0.2 }}
                className={`relative flex flex-col md:flex-row items-start ${isEven ? 'md:flex-row-reverse' : ''}`}
              >
                
                {/* Center Node */}
                <div className="absolute left-[16px] md:left-[50%] top-0 w-3 h-3 -translate-x-1/2 rounded-full bg-dark-bg border-2 border-neon-purple z-10 group-hover:bg-neon-purple transition-colors shadow-[0_0_10px_rgba(192,132,252,0.5)]" />
                
                {/* Content Box */}
                <div className={`ml-12 md:ml-0 w-full md:w-[45%] ${isEven ? 'md:pl-12' : 'md:pr-12'} group`}>
                  <div className="glass-panel p-6 rounded-xl hover:border-neon-purple/50 transition-colors duration-300 relative overflow-hidden">
                    {/* Hover Glow */}
                    <div className="absolute inset-0 bg-gradient-to-r from-neon-purple/0 to-neon-purple/5 opacity-0 group-hover:opacity-100 transition-opacity" />
                    
                    <div className="relative z-10">
                      <span className="text-xs font-mono text-neon-purple mb-2 block">{item.year}</span>
                      <h3 className="text-xl font-bold text-dark-text mb-1">{item.role}</h3>
                      <h4 className="text-sm text-dark-muted mb-4">{item.company}</h4>
                      <p className="text-sm text-dark-text/80 mb-4 font-light leading-relaxed">
                        {item.description}
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {item.tech.map((tech, i) => (
                          <span key={i} className="text-[10px] uppercase font-mono tracking-wider px-2 py-1 bg-dark-bg border border-dark-border rounded text-dark-muted group-hover:border-neon-purple/30 group-hover:text-neon-purple transition-colors">
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
                
              </motion.div>
            );
          })}
        </div>
        
      </div>
    </section>
  );
}
