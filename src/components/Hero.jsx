import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { FaTrophy, FaUsers } from 'react-icons/fa';
import Particles from './Particles';

export default function Hero() {
  const ref = useRef(null);
  const { scrollY } = useScroll({ target: ref, offset: ['start start', 'end start'] });

  // Слои движутся с разной скоростью → параллакс
  const yVideo = useTransform(scrollY, [0, 800], [0, 250]);   // фон медленнее
  const yLogo  = useTransform(scrollY, [0, 800], [0, 120]);
  const yText  = useTransform(scrollY, [0, 800], [0, -40]);   // текст чуть вверх
  const opacity = useTransform(scrollY, [0, 600], [1, 0]);    // затухает при скролле

  return (
    <section
      ref={ref}
      className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20"
    >
      {/* === ФОНОВЫЕ СЛОИ (параллакс) === */}
      <motion.div style={{ y: yVideo }} className="absolute inset-0">
        <video
          autoPlay loop muted playsInline
          poster="/logos/unify.png"
          className="w-full h-full object-cover"
          style={{ opacity: 0.35 }}
        >
          <source src="/media/logo-anim.mp4" type="video/mp4" />
        </video>
      </motion.div>

      {/* Затемнение + сетка */}
      <div className="absolute inset-0 bg-gradient-to-b from-brand-darker/70 via-brand-darker/40 to-brand-darker/90" />
      <div className="absolute inset-0 grid-overlay opacity-30 pointer-events-none" />

      {/* Свечение (параллакс со своей скоростью) */}
      <motion.div style={{ y: yLogo }} className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 -left-32 w-96 h-96 bg-brand-red/20 rounded-full blur-[120px]" />
        <div className="absolute bottom-1/4 -right-32 w-96 h-96 bg-brand-orange/20 rounded-full blur-[120px]" />
      </motion.div>

      {/* === ИСКРЫ === */}
      <Particles count={70} />

      {/* === КОНТЕНТ === */}
      <motion.div
        style={{ y: yText, opacity }}
        className="relative z-10 max-w-7xl mx-auto px-4 md:px-8 text-center"
      >
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="font-display font-black text-6xl md:text-8xl lg:text-9xl tracking-tight mb-4"
        >
          TEAM{' '}
          <span className="relative inline-block">
            <span className="relative z-10 bg-gradient-to-r from-brand-red via-brand-red-light to-brand-orange bg-clip-text text-transparent">
              UNIFY
            </span>
            <span className="absolute inset-0 bg-gradient-to-r from-brand-red to-brand-orange blur-2xl opacity-50" />
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="font-mono text-lg md:text-xl text-white/70 mb-4 tracking-wider"
        >
          [ FACEIT LEVEL 4-7 ]
        </motion.p>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="font-mono text-sm text-brand-orange mb-12 tracking-widest"
        >
          EST. 2025
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="flex flex-col sm:flex-row gap-4 justify-center"
        >
          <a href="#matches" className="btn-neon inline-flex items-center justify-center gap-2">
            <FaTrophy /><span>Наши матчи</span>
          </a>
          <a href="#roster" className="btn-neon-outline inline-flex items-center justify-center gap-2">
            <FaUsers /><span>Состав команды</span>
          </a>
        </motion.div>
      </motion.div>
    </section>
  );
}