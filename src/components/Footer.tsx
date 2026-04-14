import { motion } from 'motion/react';
import { PERSONAL_INFO } from '../constants';
import { Mail, Linkedin, Phone, ArrowUpRight } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="pt-24 pb-12 px-6 md:px-12 lg:px-24 border-t border-border mt-24">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-24">
          <div>
            <h2 className="text-4xl md:text-5xl font-medium tracking-tighter mb-8 text-gradient">
              Let's build something <br />scalable together.
            </h2>
            <p className="text-text-secondary text-lg max-w-md mb-8">
              Open for collaborations and opportunities in high-scale data engineering and cloud architecture.
            </p>
            <a 
              href={`mailto:${PERSONAL_INFO.email}`}
              className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-white text-black font-medium hover:bg-accent hover:text-white transition-all duration-300 group"
            >
              Get in touch
              <ArrowUpRight size={18} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </a>
          </div>

          <div className="flex flex-col justify-end md:items-end gap-6">
            <div className="space-y-4">
              <a href={`mailto:${PERSONAL_INFO.email}`} className="flex items-center gap-3 text-text-secondary hover:text-white transition-colors justify-end">
                <span className="font-mono text-sm">{PERSONAL_INFO.email}</span>
                <Mail size={18} />
              </a>
              <a href={`tel:${PERSONAL_INFO.phone.replace(/\s/g, '')}`} className="flex items-center gap-3 text-text-secondary hover:text-white transition-colors justify-end">
                <span className="font-mono text-sm">{PERSONAL_INFO.phone}</span>
                <Phone size={18} />
              </a>
              <a href={PERSONAL_INFO.linkedin} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 text-text-secondary hover:text-white transition-colors justify-end">
                <span className="font-mono text-sm">LinkedIn</span>
                <Linkedin size={18} />
              </a>
            </div>
          </div>
        </div>

        <div className="flex flex-col md:flex-row justify-between items-center gap-6 pt-12 border-t border-white/5">
          <p className="text-text-secondary/50 text-xs font-mono tracking-widest uppercase">
            © {currentYear} {PERSONAL_INFO.name}
          </p>
          <div className="flex gap-8">
            <span className="text-text-secondary/30 text-[10px] uppercase tracking-[0.2em] font-mono">Precision</span>
            <span className="text-text-secondary/30 text-[10px] uppercase tracking-[0.2em] font-mono">Scalability</span>
            <span className="text-text-secondary/30 text-[10px] uppercase tracking-[0.2em] font-mono">Reliability</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
