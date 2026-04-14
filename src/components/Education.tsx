import { motion } from 'motion/react';
import { EDUCATION, CERTIFICATIONS } from '../constants';
import Section from './Section';
import { GraduationCap, Award, Calendar } from 'lucide-react';

export default function Education() {
  return (
    <Section id="education" title="Education & Recognition">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        {/* Education */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="space-y-8"
        >
          <div className="flex items-center gap-3 mb-8">
            <GraduationCap className="text-accent" />
            <h3 className="text-xl font-medium tracking-tight uppercase tracking-widest text-text-secondary">Education</h3>
          </div>

          <div className="glass p-8 rounded-3xl relative overflow-hidden group">
            <div className="absolute top-0 right-0 p-6 opacity-10 group-hover:opacity-20 transition-opacity">
              <GraduationCap size={80} />
            </div>
            
            <div className="relative z-10">
              <div className="flex justify-between items-start mb-4">
                <h4 className="text-2xl font-medium tracking-tight">{EDUCATION.degree}</h4>
                <span className="px-3 py-1 rounded-full bg-accent/10 text-accent text-xs font-mono">{EDUCATION.score}</span>
              </div>
              <p className="text-accent font-mono text-sm mb-4">{EDUCATION.field}</p>
              <p className="text-text-secondary mb-6">{EDUCATION.institution}</p>
              
              <div className="flex items-center gap-4 text-text-secondary/60 text-sm font-mono">
                <div className="flex items-center gap-1">
                  <Calendar size={14} />
                  <span>Class of {EDUCATION.year}</span>
                </div>
                <div className="w-1 h-1 rounded-full bg-border" />
                <span>{EDUCATION.location}</span>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Certifications */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="space-y-8"
        >
          <div className="flex items-center gap-3 mb-8">
            <Award className="text-accent" />
            <h3 className="text-xl font-medium tracking-tight uppercase tracking-widest text-text-secondary">Certifications</h3>
          </div>

          <div className="space-y-4">
            {CERTIFICATIONS.map((cert, idx) => (
              <motion.div
                key={cert.title}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="glass p-6 rounded-2xl flex items-center justify-between group hover:border-accent/30 transition-all"
              >
                <div className="flex items-center gap-4">
                  <div className="p-3 rounded-xl bg-white/5 text-text-secondary group-hover:text-accent transition-colors">
                    <Award size={20} />
                  </div>
                  <div>
                    <h4 className="font-medium tracking-tight">{cert.title}</h4>
                    <p className="text-sm text-text-secondary">{cert.issuer}</p>
                  </div>
                </div>
                <span className="text-xs font-mono text-text-secondary/50">{cert.year}</span>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </Section>
  );
}
