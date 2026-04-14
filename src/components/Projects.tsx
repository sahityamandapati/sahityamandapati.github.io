import { motion } from 'motion/react';
import { PROJECTS } from '../constants';
import Section from './Section';
import { ExternalLink, ArrowRight } from 'lucide-react';

export default function Projects() {
  return (
    <Section 
      id="projects" 
      title="Key Initiatives" 
      subtitle="A selection of high-impact data engineering projects focused on scalability and efficiency."
    >
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {PROJECTS.map((project, idx) => (
          <motion.div
            key={project.title}
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: idx * 0.1 }}
            className="group relative flex flex-col glass p-8 rounded-3xl overflow-hidden"
          >
            {/* Hover Background Effect */}
            <div className="absolute inset-0 bg-gradient-to-br from-accent/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            
            <div className="relative z-10 flex flex-col h-full">
              <div className="flex justify-between items-start mb-6">
                <span className="text-xs font-mono tracking-widest text-accent uppercase">{project.company}</span>
                <div className="p-2 rounded-full bg-white/5 border border-white/10 text-text-secondary group-hover:text-accent group-hover:border-accent/30 transition-all">
                  <ExternalLink size={16} />
                </div>
              </div>

              <h3 className="text-2xl font-medium tracking-tight mb-4 group-hover:text-accent transition-colors">
                {project.title}
              </h3>

              <p className="text-text-secondary leading-relaxed mb-8 flex-grow">
                {project.description}
              </p>

              <div className="space-y-6">
                <div className="p-4 rounded-xl bg-white/5 border border-white/10">
                  <div className="flex items-center gap-2 mb-2">
                    <ArrowRight size={14} className="text-accent" />
                    <span className="text-xs font-mono uppercase tracking-widest text-white/70">Impact</span>
                  </div>
                  <p className="text-sm text-text-secondary italic">"{project.impact}"</p>
                </div>

                <div className="flex flex-wrap gap-2">
                  {project.tech.map((t) => (
                    <span key={t} className="text-[10px] font-mono tracking-wider uppercase px-2 py-1 rounded bg-white/5 text-text-secondary/70 border border-white/5">
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}
