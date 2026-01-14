import { motion } from 'framer-motion';

interface TypewriterEffectProps {
  text: string;
  className?: string;
  delay?: number;
  start?: boolean;
}

export const TypewriterEffect = ({ 
  text, 
  className = "", 
  delay = 0, 
  start = false 
}: TypewriterEffectProps) => {
  const words = text.split(" ");
  
  return (
    <div className={`flex flex-wrap justify-center gap-x-1.5 gap-y-1 ${className}`}>
      {words.map((word, idx) => (
        <div key={idx} className="overflow-hidden">
          <motion.span
            initial={{ y: "100%", opacity: 0 }}
            animate={start ? { y: 0, opacity: 1 } : { y: "100%", opacity: 0 }}
            transition={{
              duration: 0.5,
              delay: delay + idx * 0.08, 
              ease: "easeOut"
            }}
            className="inline-block"
          >
            {word}
          </motion.span>
        </div>
      ))}
    </div>
  );
};
