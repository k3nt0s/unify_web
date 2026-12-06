import { motion } from 'framer-motion';
import { SPONSORS } from '../data/roster';

export default function Sponsors() {
  return (
    <section id="sponsors" className="relative py-24 bg-gradient-to-b from-transparent via-brand-dark/50 to-transparent">
      <div className="relative max-w-7xl mx-auto px-4 md:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="font-mono text-brand-red text-sm uppercase tracking-[0.3em] mb-2">
            // PARTNERS
          </div>
          <h2 className="font-display font-black text-5xl md:text-7xl">
            SPONS<span className="text-brand-red">ORS</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-6">
          {SPONSORS.map((sponsor, idx) => (
            <motion.a
              key={sponsor.id}
              href="#"
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.05 }}
              whileHover={{ y: -4 }}
              className="group relative aspect-square glass-card p-6 flex items-center justify-center
                         grayscale hover:grayscale-0 transition-all duration-500"
            >
              <img
                src={sponsor.logo}
                alt={sponsor.name}
                className="max-w-full max-h-full object-contain transition-all duration-500 
                           group-hover:drop-shadow-[0_0_10px_rgba(230,57,70,0.8)]"
                onError={(e) => {
                  e.target.src = `https://ui-avatars.com/api/?name=${encodeURIComponent(sponsor.name)}&background=1a1a1a&color=fff&size=200&font-size=0.33`;
                }}
              />
              
              <div className="absolute inset-0 border border-brand-red/0 group-hover:border-brand-red/50 
                              transition-all duration-300 pointer-events-none" />
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}