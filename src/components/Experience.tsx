import { motion } from 'motion/react';
import { EXPERIENCE } from '../constants';
import Section from './Section';
import { Briefcase } from 'lucide-react';

export default function Experience() {
  return (
    <Section 
      id="experience" 
      title="Professional Journey" 
      subtitle="8+ years of experience driving data excellence at global technology leaders."
    >
      <div className="space-y-12 relative before:absolute before:left-[17px] before:top-2 before:bottom-2 before:w-px before:bg-border">
        {EXPERIENCE.map((exp, idx) => (
          <motion.div
            key={exp.company + exp.role}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: idx * 0.1 }}
            className="relative pl-12"
          >
            {/* Timeline Dot */}
            <div className="absolute left-0 top-2 w-9 h-9 rounded-full bg-bg border border-border flex items-center justify-center z-10 group-hover:border-accent transition-colors">
              <Briefcase size={14} className="text-accent" />
            </div>

            <div className="flex flex-col md:flex-row md:items-center justify-between gap-2 mb-4">
              <div>
                <h3 className="text-2xl font-medium tracking-tight text-white">{exp.role}</h3>
                <p className="text-accent font-mono text-sm uppercase tracking-wider">{exp.company}</p>
              </div>
              <div className="text-right">
                <p className="text-text-secondary font-mono text-sm">{exp.period}</p>
                <p className="text-text-secondary/50 text-xs uppercase tracking-widest">{exp.location}</p>
              </div>
            </div>

            <ul className="space-y-3">
              {exp.highlights.map((highlight, hIdx) => (
                <li key={hIdx} className="flex gap-3 text-text-secondary leading-relaxed">
                  <span className="mt-2 w-1.5 h-1.5 rounded-full bg-accent/30 shrink-0" />
                  {highlight}
                </li>
              ))}
            </ul>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}
