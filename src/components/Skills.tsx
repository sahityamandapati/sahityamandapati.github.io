import { motion } from 'motion/react';
import { SKILLS } from '../constants';
import Section from './Section';

export default function Skills() {
  return (
    <Section 
      id="skills" 
      title="Technical Expertise" 
      subtitle="Specialized in building robust data architectures and scalable processing pipelines."
    >
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {SKILLS.map((skillGroup, idx) => (
          <motion.div
            key={skillGroup.category}
            initial={{ opacity: 0, x: idx % 2 === 0 ? -20 : 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: idx * 0.1 }}
            className="glass p-8 rounded-2xl group hover:border-accent/50 transition-all duration-500"
          >
            <div className="flex items-center gap-4 mb-6">
              <div className="p-3 rounded-xl bg-accent/10 text-accent group-hover:bg-accent group-hover:text-white transition-all duration-500">
                <skillGroup.icon size={24} />
              </div>
              <h3 className="text-xl font-medium tracking-tight">{skillGroup.category}</h3>
            </div>
            
            <div className="flex flex-wrap gap-2">
              {skillGroup.items.map((item) => (
                <span 
                  key={item}
                  className="px-3 py-1 text-xs font-mono tracking-tight bg-white/5 border border-white/10 rounded-full text-text-secondary hover:text-white hover:border-accent/30 transition-colors"
                >
                  {item}
                </span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}
