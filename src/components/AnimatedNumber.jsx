import { useEffect } from 'react';
import { motion, useSpring, useTransform } from 'framer-motion';

export default function AnimatedNumber({ value, className = '' }) {
  const raw = String(value).replace(/,/g, '');
  const num = parseFloat(raw);
  const isNum = !isNaN(num);
  const decimals = (raw.split('.')[1] || '').length;
  const suffix = isNum ? raw.replace(/[\d.]/g, '') : '';

  const spring = useSpring(0, { stiffness: 90, damping: 22 });
  
  useEffect(() => {
    if (isNum) spring.set(num);
  }, [num, isNum, spring]);

  const display = useTransform(spring, (v) =>
    isNum ? v.toFixed(decimals) + suffix : String(value)
  );

  return <motion.span className={className}>{display}</motion.span>;
}