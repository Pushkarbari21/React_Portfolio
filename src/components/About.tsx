import { motion } from 'framer-motion';

export default function About() {
  return (
    <section id="about" className="min-h-screen relative py-24 px-6 md:px-24">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="w-full flex flex-col items-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-black mb-6 text-dark-text tracking-tight text-center">
            About Me
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-transparent via-neon-cyan to-transparent" />
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 relative">

          {/* Sticky Left Side */}
          <div className="lg:col-span-5 relative">
            <div className="sticky top-24">
              <motion.div
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.6 }}
              >
                <div className="glass-panel p-8 rounded-2xl relative overflow-hidden group">
                  <div className="absolute inset-0 bg-gradient-to-br from-neon-purple/5 to-neon-cyan/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                  {/* Developer Info Code Snippet */}
                  <motion.div
                    animate={{ y: [0, -5, 0] }}
                    transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
                    className="w-full bg-[#0a0a0f] rounded-xl border border-dark-border relative overflow-hidden mb-6 shadow-[0_0_30px_rgba(0,242,254,0.05)] group-hover:shadow-[0_0_30px_rgba(0,242,254,0.15)] transition-shadow duration-500"
                  >
                    {/* Window Header */}
                    <div className="flex items-center px-4 py-2.5 border-b border-dark-border/80 bg-white/5">
                      <div className="flex gap-2">
                        <div className="w-2.5 h-2.5 rounded-full bg-red-500/80" />
                        <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/80" />
                        <div className="w-2.5 h-2.5 rounded-full bg-green-500/80" />
                      </div>
                      <div className="ml-4 text-[11px] font-mono text-dark-muted tracking-wider">
                        profile.ts
                      </div>
                    </div>

                    {/* Code Content */}
                    <div className="p-6 font-mono text-[13px] sm:text-sm leading-loose text-gray-300">
                      <div><span className="text-neon-purple">const</span> <span className="text-blue-400">developer</span> = <span className="text-yellow-300">{"{"}</span></div>

                      <div className="pl-4">
                        <span className="text-neon-cyan">name</span>: <span className="text-green-400">'Pushkar Bari'</span>,
                      </div>

                      <div className="pl-4">
                        <span className="text-neon-cyan">role</span>: <span className="text-green-400">'Computer Engineering Student'</span>,
                      </div>

                      <div className="pl-4">
                        <span className="text-neon-cyan">skills</span>: <span className="text-neon-purple">{"["}</span><span className="text-green-400">'React'</span>, <span className="text-green-400">'Tailwind CSS'</span>, <span className="text-green-400">'JavaScript'</span> <span className="text-green-400">'C'</span> <span className="text-green-400">'Java'</span> <span className="text-green-400">'Python'</span><span className="text-neon-purple">{"]"}</span>,
                      </div>

                      <div className="pl-4">
                        <span className="text-neon-cyan">passions</span>: <span className="text-neon-purple">{"["}</span>
                      </div>

                      <div className="pl-8 text-green-400 text-xs sm:text-[13px]">
                        'Full-Stack Dev', 'Problem Solving'
                      </div>

                      <div className="pl-4 text-neon-purple">{"]"}</div>

                      <div><span className="text-yellow-300">{"}"}</span>;</div>
                    </div>
                  </motion.div>

                  <p className="font-mono text-sm text-neon-cyan">Status: Open to work</p>
                  <p className="font-mono text-sm text-dark-muted mt-1">Location: Shirpur, Maharashtra</p>
                </div>
              </motion.div>
            </div>
          </div>

          {/* Scrolling Right Side */}
          <div className="lg:col-span-7 flex flex-col gap-12 pt-12 lg:pt-32">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              className="prose prose-invert max-w-none"
            >
              <p className="text-xl text-dark-text leading-relaxed font-light">
                I am a <strong className="font-bold text-white">Computer Engineering student</strong> with a strong interest in full-stack web development. I enjoy building scalable and user-friendly applications using modern technologies like React and Node.js.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              className="glass-panel p-8 rounded-2xl border-l-4 border-l-neon-purple"
            >
              <h3 className="text-2xl font-bold mb-4">Philosophy</h3>
              <p className="text-dark-muted leading-relaxed">
                I am passionate about solving real-world problems through code and continuously improving my skills by working on practical projects and exploring new tools.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              className="grid grid-cols-2 gap-4"
            >
              <div className="glass-panel p-6 rounded-xl">
                <div className="text-3xl font-black text-transparent bg-clip-text bg-gradient-to-br from-neon-cyan to-blue-500 mb-2">
                  100%
                </div>
                <div className="text-sm font-mono text-dark-muted uppercase tracking-wider">Dedication</div>
              </div>
              <div className="glass-panel p-6 rounded-xl">
                <div className="text-3xl font-black text-transparent bg-clip-text bg-gradient-to-br from-neon-purple to-pink-500 mb-2">
                  ∞
                </div>
                <div className="text-sm font-mono text-dark-muted uppercase tracking-wider">Learning Rate</div>
              </div>
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
}
