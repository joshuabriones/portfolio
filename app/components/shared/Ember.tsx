import { motion } from 'framer-motion';

interface EmberProps {
  delay: number;
  scale?: number;
}

export const Ember = ({ delay, scale = 1 }: EmberProps) => (
  <motion.div
    initial={{ y: 0, opacity: 0, x: 0 }}
    animate={{ 
      y: -100 - Math.random() * 200, 
      opacity: [0, 1, 0], 
      x: (Math.random() - 0.5) * 50 
    }}
    transition={{ 
      duration: 2 + Math.random() * 3, 
      repeat: Infinity, 
      delay: delay,
      ease: "easeOut" 
    }}
    style={{ scale }}
    className="absolute w-1 h-1 bg-orange-500 rounded-full blur-[1px]"
  />
);
