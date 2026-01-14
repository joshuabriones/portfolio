import { motion } from 'framer-motion';

interface DustStormTransitionProps {
  onCover: () => void;
}

export const DustStormTransition = ({ onCover }: DustStormTransitionProps) => {
  return (
    <motion.div className="absolute inset-0 bg-[#1c140d] overflow-hidden flex items-center justify-center z-50">
       <div className="absolute inset-0 opacity-30 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')]"></div>
       {[...Array(3)].map((_, i) => (
         <motion.div
            key={i}
            initial={{ x: "100%" }}
            animate={{ x: "-100%" }}
            transition={{ 
                duration: 1.5, 
                delay: i * 0.2, 
                ease: "easeInOut",
                onComplete: i === 1 ? onCover : undefined
            }}
            className="absolute inset-0 bg-gradient-to-l from-transparent via-[#4a3b2a] to-transparent opacity-80"
         />
       ))}
       <div className="absolute inset-0 pointer-events-none">
          {[...Array(50)].map((_, i) => (
             <motion.div
                key={i}
                initial={{ x: "120vw", y: (Math.random()) * 100 + "vh" }}
                animate={{ x: "-20vw" }}
                transition={{ 
                    duration: 1 + Math.random(), 
                    delay: Math.random() * 0.5 
                }}
                className="absolute w-2 h-2 bg-orange-100/20 rounded-full blur-sm"
             />
          ))}
       </div>
       <motion.div
         initial={{ opacity: 0, scale: 0.9 }}
         animate={{ opacity: 1, scale: 1 }}
         transition={{ delay: 0.3, duration: 0.5 }}
         className="z-10 text-orange-200/30 font-serif tracking-[0.5em] text-2xl"
       >
         TRAVERSING...
       </motion.div>
    </motion.div>
  );
};
