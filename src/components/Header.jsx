import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaBars, FaTimes, FaDiscord } from 'react-icons/fa';

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const navLinks = [
    { name: 'Line-up', href: '#roster' },
    { name: 'Matches', href: '#matches' },
    { name: 'Media', href: '#media' },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-brand-darker/80 backdrop-blur-lg border-b border-brand-red/20'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 md:px-8 py-4 flex items-center justify-between">
        {/* LOGO */}
        <a href="#" className="flex items-center gap-3 group">
          <img 
  src="/logos/unify.png" 
  alt="Unify eSports"
  className="w-12 h-12 object-contain"
/>
          <div className="hidden sm:block">
            <div className="font-display font-black text-xl tracking-wider leading-none">UNIFY</div>
            <div className="font-mono text-xs text-brand-red/80 tracking-widest">ESPORTS.CS2</div>
          </div>
        </a>

        {/* NAV (desktop) */}
        <nav className="hidden lg:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="relative font-display font-semibold text-sm uppercase tracking-wider 
                         text-white/80 hover:text-white transition-colors group"
            >
              {link.name}
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-brand-red to-brand-orange
                               group-hover:w-full transition-all duration-300" />
            </a>
          ))}
        </nav>

        {/* CTA */}
        <div className="hidden lg:block">
          <a href="#contact" className="btn-neon flex items-center gap-2">
            <FaDiscord />
            <span>Join Us</span>
          </a>
        </div>

        {/* Burger */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="lg:hidden text-2xl text-white"
          aria-label="Menu"
        >
          {menuOpen ? <FaTimes /> : <FaBars />}
        </button>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="lg:hidden bg-brand-darker/95 backdrop-blur-xl border-t border-brand-red/20"
          >
            <nav className="flex flex-col p-6 gap-4">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className="font-display font-semibold text-lg uppercase tracking-wider 
                             text-white/80 hover:text-brand-red py-2 border-b border-white/5"
                >
                  {link.name}
                </a>
              ))}
              <a href="#contact" className="btn-neon text-center mt-4">
                Join Us
              </a>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}