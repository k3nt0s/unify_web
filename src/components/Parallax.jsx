import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

// Скорость < 1 — движется медленнее фона (эффект глубины)
export default function Parallax({ children, speed = 0.4, className = '' }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });
  const y = useTransform(scrollYProgress, [0, 1], ['0%', `${(1 - speed) * 100}%`]);
  return (
    <div ref={ref} className={className}>
      <motion.div style={{ y }}>{children}</motion.div>
    </div>
  );
}