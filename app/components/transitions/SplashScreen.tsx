import { motion } from 'framer-motion';

interface SplashScreenProps {
  onComplete: () => void;
}

export const SplashScreen = ({ onComplete }: SplashScreenProps) => {
  return (
    <motion.div
      className="fixed inset-0 z-[9999] bg-[#2c241b] flex flex-col items-center justify-center overflow-hidden"
      exit={{ 
        opacity: 0, 
        transition: { duration: 1.5, ease: "easeInOut" } 
      }}
    >
        {/* Abstract "Drawing" Animation */}
        <div className="absolute inset-0 flex items-center justify-center">
            <svg width="600" height="600" viewBox="0 0 600 600" className="overflow-visible opacity-80">
                <motion.path 
                    d="M300,150 C200,100 100,200 150,300 C200,400 100,500 300,450 C500,400 400,200 300,150"
                    fill="none"
                    stroke="#d4b483"
                    strokeWidth="1"
                    initial={{ pathLength: 0, opacity: 0 }}
                    animate={{ pathLength: 1, opacity: [0, 0.5, 0] }}
                    transition={{ duration: 2, ease: "easeInOut", times: [0, 0.5, 1] }}
                />
                <motion.path 
                    d="M300,150 C400,100 500,200 450,300 C400,400 500,500 300,450 C100,400 200,200 300,150"
                    fill="none"
                    stroke="#fb923c"
                    strokeWidth="1"
                    initial={{ pathLength: 0, opacity: 0 }}
                    animate={{ pathLength: 1, opacity: [0, 0.5, 0] }}
                    transition={{ duration: 2.2, ease: "easeInOut", delay: 0.2 }}
                />
                <motion.circle 
                    cx="300" cy="300" r="100"
                    fill="none"
                    stroke="#d4b483"
                    strokeWidth="2"
                    initial={{ pathLength: 0, opacity: 0, scale: 0.8 }}
                    animate={{ pathLength: 1, opacity: 1, scale: 1 }}
                    transition={{ duration: 2, ease: "easeInOut", delay: 1 }}
                    onAnimationComplete={onComplete}
                />
                {[...Array(12)].map((_, i) => (
                    <motion.line
                        key={i}
                        x1="300" y1="300" x2="300" y2="100"
                        transform={`rotate(${i * 30} 300 300)`}
                        stroke="#fb923c"
                        strokeWidth="1"
                        strokeOpacity="0.5"
                        initial={{ pathLength: 0 }}
                        animate={{ pathLength: [0, 1, 0] }}
                        transition={{ duration: 1.5, delay: 2 + (i * 0.05), ease: "easeInOut" }}
                    />
                ))}
            </svg>
        </div>
        <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: [0, 1, 0] }}
            transition={{ duration: 3, times: [0, 0.5, 1] }}
            className="absolute bottom-20 text-[#a69580] font-serif italic text-sm tracking-widest"
        >
            Forming Idea...
        </motion.div>
    </motion.div>
  );
};
