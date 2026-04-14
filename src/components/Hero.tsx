import { motion } from 'motion/react';
import { Mail, Linkedin, MapPin, ChevronDown } from 'lucide-react';
import { PERSONAL_INFO } from '../constants';

export default function Hero() {
  return (
    <section className="relative min-h-screen flex flex-col justify-center px-6 md:px-12 lg:px-24 max-w-7xl mx-auto overflow-hidden">
      {/* Background Decorative Elements */}
      <div className="absolute top-1/4 -right-24 w-96 h-96 bg-accent/10 rounded-full blur-3xl -z-10" />
      <div className="absolute bottom-1/4 -left-24 w-72 h-72 bg-blue-500/5 rounded-full blur-3xl -z-10" />

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
      >
        <div className="flex items-center gap-2 mb-6">
          <div className="h-px w-8 bg-accent" />
          <span className="text-accent font-mono text-sm tracking-widest uppercase">
            Data Engineering Specialist
          </span>
        </div>

        <h1 className="text-6xl md:text-8xl font-medium tracking-tighter mb-8 text-gradient leading-[0.9]">
          {PERSONAL_INFO.name}
        </h1>

        <p className="text-xl md:text-2xl text-text-secondary max-w-3xl leading-relaxed mb-12 font-light">
          {PERSONAL_INFO.summary}
        </p>

        <div className="flex flex-wrap gap-8 items-center">
          <div className="flex gap-6">
            <a 
              href={`mailto:${PERSONAL_INFO.email}`}
              className="group flex items-center gap-2 text-text-secondary hover:text-white transition-colors"
            >
              <div className="p-2 rounded-full border border-border group-hover:border-accent transition-colors">
                <Mail size={18} />
              </div>
              <span className="text-sm font-mono tracking-tight">{PERSONAL_INFO.email}</span>
            </a>
            <a 
              href={PERSONAL_INFO.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-2 text-text-secondary hover:text-white transition-colors"
            >
              <div className="p-2 rounded-full border border-border group-hover:border-accent transition-colors">
                <Linkedin size={18} />
              </div>
              <span className="text-sm font-mono tracking-tight">LinkedIn</span>
            </a>
          </div>
          
          <div className="flex items-center gap-2 text-text-secondary">
            <MapPin size={18} className="text-accent" />
            <span className="text-sm font-mono tracking-tight">{PERSONAL_INFO.location}</span>
          </div>
        </div>
      </motion.div>

      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 1 }}
        className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="text-[10px] uppercase tracking-[0.3em] text-text-secondary/50 font-mono">Scroll to explore</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
        >
          <ChevronDown size={20} className="text-text-secondary/30" />
        </motion.div>
      </motion.div>
    </section>
  );
}
