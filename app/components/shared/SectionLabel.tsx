import { motion } from 'framer-motion';

interface SectionLabelProps {
  text: string;
}

export const SectionLabel = ({ text }: SectionLabelProps) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 1, delay: 0.3 }}
    className="mb-6 font-serif tracking-[0.3em] uppercase text-sm font-bold text-orange-200/50 flex items-center justify-center gap-3"
  >
    <div className="h-[1px] w-8 bg-orange-200/30"></div>
    {text}
    <div className="h-[1px] w-8 bg-orange-200/30"></div>
  </motion.div>
);
