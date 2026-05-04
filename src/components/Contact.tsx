import { useState } from 'react';
import { motion } from 'framer-motion';
import { Terminal, Send, CheckCircle2 } from 'lucide-react';

export default function Contact() {
  const [status, setStatus] = useState<'idle' | 'sending' | 'success'>('idle');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('sending');
    // Simulate network request
    setTimeout(() => {
      setStatus('success');
      setTimeout(() => setStatus('idle'), 3000);
    }, 1500);
  };

  return (
    <section id="contact" className="min-h-screen relative py-24 px-6 md:px-24 flex items-center justify-center">
      <div className="w-full max-w-4xl relative">
        
        {/* Background glow */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80%] h-[80%] bg-neon-cyan/5 rounded-full blur-[120px] pointer-events-none" />

        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="glass-panel rounded-2xl overflow-hidden shadow-2xl border border-dark-border relative z-10"
        >
          {/* Window Header */}
          <div className="bg-dark-bg/80 border-b border-dark-border px-6 py-4 flex items-center justify-between">
            <div className="flex gap-2">
              <div className="w-3 h-3 rounded-full bg-dark-muted/50 hover:bg-red-500 transition-colors" />
              <div className="w-3 h-3 rounded-full bg-dark-muted/50 hover:bg-yellow-500 transition-colors" />
              <div className="w-3 h-3 rounded-full bg-dark-muted/50 hover:bg-green-500 transition-colors" />
            </div>
            <div className="text-sm font-mono text-dark-muted flex items-center gap-2">
              <Terminal size={14} />
              <span>establish_connection.sh</span>
            </div>
            <div className="w-12" /> {/* Spacer */}
          </div>

          {/* Form Content */}
          <div className="p-8 md:p-12">
            <h2 className="text-3xl md:text-4xl font-black text-white mb-2">INITIATE CONTACT</h2>
            <p className="text-dark-muted mb-8 font-mono text-sm">System ready for incoming transmission...</p>

            {status === 'success' ? (
              <motion.div 
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="flex flex-col items-center justify-center py-16 text-center"
              >
                <CheckCircle2 size={64} className="text-neon-cyan mb-6" />
                <h3 className="text-2xl font-bold text-white mb-2">Transmission Successful</h3>
                <p className="text-dark-muted font-mono">Message delivered to root node.</p>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2 group">
                    <label className="text-xs font-mono text-neon-cyan uppercase tracking-wider block group-focus-within:text-white transition-colors">
                      Identifier (Name)
                    </label>
                    <input 
                      type="text" 
                      required
                      className="w-full bg-dark-bg border-b-2 border-dark-border focus:border-neon-cyan px-0 py-2 outline-none text-white font-mono text-sm transition-colors"
                      placeholder="guest_user"
                    />
                  </div>
                  <div className="space-y-2 group">
                    <label className="text-xs font-mono text-neon-purple uppercase tracking-wider block group-focus-within:text-white transition-colors">
                      Return Address (Email)
                    </label>
                    <input 
                      type="email" 
                      required
                      className="w-full bg-dark-bg border-b-2 border-dark-border focus:border-neon-purple px-0 py-2 outline-none text-white font-mono text-sm transition-colors"
                      placeholder="pushkarbari21@gmail.com"
                    />
                  </div>
                </div>

                <div className="space-y-2 group">
                  <label className="text-xs font-mono text-dark-muted uppercase tracking-wider block group-focus-within:text-white transition-colors">
                    Payload (Message)
                  </label>
                  <textarea 
                    required
                    rows={4}
                    className="w-full bg-dark-bg border-2 border-dark-border focus:border-dark-muted rounded-lg p-4 outline-none text-white font-mono text-sm transition-colors resize-none"
                    placeholder="Enter your message here..."
                  />
                </div>

                <button 
                  type="submit" 
                  disabled={status === 'sending'}
                  className="group relative flex items-center justify-center gap-2 w-full py-4 bg-white text-dark-bg font-bold uppercase tracking-wider rounded-lg hover:bg-neon-cyan transition-colors disabled:opacity-50 disabled:cursor-not-allowed overflow-hidden"
                >
                  <span className="relative z-10 flex items-center gap-2">
                    {status === 'sending' ? 'Transmitting...' : 'Execute Send'} 
                    <Send size={18} className={`transition-transform ${status === 'sending' ? 'translate-x-4 opacity-0' : 'group-hover:translate-x-1'}`} />
                  </span>
                </button>
              </form>
            )}
          </div>
        </motion.div>

      </div>
    </section>
  );
}
