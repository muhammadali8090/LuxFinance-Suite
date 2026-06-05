import { useEffect, useRef, useState } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';

export default function AnimatedNumber({ value, prefix = '', format = 'number', duration = 1500 }) {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setInView(true); observer.disconnect(); } },
      { threshold: 0.3 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  const motionVal = useMotionValue(0);
  const springVal = useSpring(motionVal, { stiffness: 80, damping: 20 });

  useEffect(() => {
    if (inView) {
      const timer = setTimeout(() => motionVal.set(value), 100);
      return () => clearTimeout(timer);
    }
  }, [inView, value, motionVal]);

  function formatVal(v) {
    if (format === 'currency') return prefix + Math.round(v).toLocaleString();
    if (format === 'number') return Math.round(v).toLocaleString();
    return Math.round(v).toLocaleString();
  }

  const display = useTransform(springVal, (v) => formatVal(v));

  return (
    <span ref={ref} className="kpi-value">
      {inView ? <motion.span>{display}</motion.span> : <span>{formatVal(0)}</span>}
    </span>
  );
}
