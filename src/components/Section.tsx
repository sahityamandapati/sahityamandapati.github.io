import { motion } from 'motion/react';
import { ReactNode } from 'react';

interface SectionProps {
  children: ReactNode;
  id?: string;
  className?: string;
  title?: string;
  subtitle?: string;
}

export default function Section({ children, id, className = "", title, subtitle }: SectionProps) {
  return (
    <section id={id} className={`py-24 px-6 md:px-12 lg:px-24 max-w-7xl mx-auto ${className}`}>
      {title && (
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-medium tracking-tight mb-4 text-gradient">
            {title}
          </h2>
          {subtitle && (
            <p className="text-text-secondary max-w-2xl text-lg">
              {subtitle}
            </p>
          )}
          <div className="h-px w-24 bg-accent mt-8" />
        </motion.div>
      )}
      {children}
    </section>
  );
}
