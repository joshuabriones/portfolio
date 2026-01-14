import { motion } from 'framer-motion';
import { ArrowUp, ArrowDown as ArrowDownIcon } from 'lucide-react';

export const KeyboardHint = () => {
  return (
    <motion.div 
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: 2, duration: 1 }}
      className="fixed bottom-8 right-8 z-40 hidden md:flex flex-col items-center gap-2 mix-blend-plus-lighter"
    >
      <div className="text-[10px] uppercase tracking-widest text-orange-200/40 font-serif mb-1">Traverse</div>
      <div className="flex flex-col gap-1">
        <div className="w-8 h-8 rounded border border-orange-200/20 flex items-center justify-center bg-black/20 backdrop-blur-sm">
          <ArrowUp size={14} className="text-orange-200" />
        </div>
        <div className="w-8 h-8 rounded border border-orange-200/20 flex items-center justify-center bg-black/20 backdrop-blur-sm">
          <ArrowDownIcon size={14} className="text-orange-200" />
        </div>
      </div>
    </motion.div>
  );
};
