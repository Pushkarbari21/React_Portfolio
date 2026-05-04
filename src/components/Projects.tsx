import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ExternalLink } from 'lucide-react';
import { FaGithub } from 'react-icons/fa';

const projects = [
  {
    title: 'Lost and Found Portal',
    type: 'Full-Stack Web Application',
    description: 'Built a full-stack web platform to report and find lost items, with integrated backend and database for efficient data management.',
    tech: ['React', 'Tailwind', 'MongoDB', 'Node.js'],
    image: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&q=80&w=800'
  },
  {
    title: 'Portfolio',
    type: 'Personal Portfolio Website',
    description: 'Developed a responsive personal portfolio to showcase projects, skills, and experience with a clean and modern UI.',
    tech: ['React', 'Tailwind'],
    image: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&q=80&w=800'
  }
];

export default function Projects() {
  const targetRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: targetRef,
  });

  const x = useTransform(scrollYProgress, [0, 1], ["10%", "-65%"]);

  return (
    <section id="projects" ref={targetRef} className="relative h-[300vh]">
      <div className="sticky top-0 flex h-screen items-center overflow-hidden bg-dark-bg/50 backdrop-blur-sm">
        
        <div className="absolute top-24 left-0 w-full text-center px-6 z-10">
          <h2 className="text-4xl md:text-5xl font-black text-dark-text tracking-tight">
            Projects
          </h2>
        </div>

        <motion.div style={{ x }} className="flex gap-6 pl-6 md:pl-24 mt-16 overflow-x-auto scroll-smooth snap-x snap-mandatory w-full hide-scrollbar">
          {projects.map((project, index) => (
            <div 
              key={index} 
              className="w-full min-w-full sm:min-w-[50%] lg:min-w-[33%] max-w-[800px] h-[60vh] shrink-0 glass-panel rounded-2xl overflow-hidden group relative snap-center"
            >
              {/* Image Background */}
              <div className="absolute inset-0">
                <div className="absolute inset-0 bg-dark-bg/80 group-hover:bg-dark-bg/40 transition-colors duration-500 z-10" />
                <img 
                  src={project.image} 
                  alt={project.title} 
                  className="w-full h-auto min-h-full object-cover filter grayscale group-hover:grayscale-0 scale-100 group-hover:scale-110 transition-all duration-700"
                />
              </div>

              {/* Content Overlay */}
              <div className="absolute inset-0 z-20 flex flex-col justify-end p-8 md:p-12">
                <div className="transform translate-y-8 group-hover:translate-y-0 transition-transform duration-500">
                  <span className="text-neon-cyan font-mono text-sm mb-2 block">{project.type}</span>
                  <h3 className="text-3xl md:text-5xl font-black text-white mb-4 tracking-tight">{project.title}</h3>
                  <p className="text-gray-300 max-w-xl mb-6 font-light opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100">
                    {project.description}
                  </p>
                  
                  <div className="flex flex-wrap gap-3 mb-8 opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-200">
                    {project.tech.map((tech, i) => (
                      <span key={i} className="px-3 py-1 bg-dark-bg/80 backdrop-blur-md border border-white/10 rounded-full text-xs font-mono text-white">
                        {tech}
                      </span>
                    ))}
                  </div>
                  
                  <div className="flex gap-4 opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-300">
                    <a href="#" className="flex items-center gap-2 px-6 py-2 bg-white text-dark-bg font-bold rounded hover:bg-neon-cyan transition-colors">
                      <ExternalLink size={16} /> Live Site
                    </a>
                    <a href="#" className="flex items-center gap-2 px-6 py-2 bg-dark-bg/80 backdrop-blur-md border border-white/20 text-white font-bold rounded hover:bg-white/10 transition-colors">
                      <FaGithub size={16} /> Source
                    </a>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
