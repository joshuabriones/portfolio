import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import { TypewriterEffect } from '../shared/TypewriterEffect';

interface HomeSectionProps {
  enableAnimations: boolean;
}

export const HomeSection = ({ enableAnimations }: HomeSectionProps) => {
    const sectionRef = useRef(null);
    const isInView = useInView(sectionRef, { amount: 0.5 });
    
    // Combine splash state with visibility state
    const shouldAnimate = enableAnimations && isInView;

    return (
        <section 
            ref={sectionRef}
            className="relative w-screen h-screen flex flex-col items-center justify-center overflow-hidden bg-[#2c241b] text-[#e3d5c6] flex-shrink-0"
        >
            <div className="absolute inset-0 opacity-20 bg-[url('https://www.transparenttextures.com/patterns/rough-cloth.png')] pointer-events-none"></div>
            
            <motion.div 
                initial={{ y: 200, opacity: 0 }}
                animate={shouldAnimate ? { y: 0, opacity: 1 } : { y: 200, opacity: 0 }}
                transition={{ duration: 2, ease: "easeOut", delay: 0.5 }}
                className="absolute top-20 w-64 h-64 rounded-full bg-gradient-to-b from-orange-600 to-yellow-600 blur-3xl opacity-40"
            />

            <div className="z-10 text-center px-6 max-w-4xl">
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={shouldAnimate ? { opacity: 1 } : { opacity: 0 }}
                    transition={{ duration: 1.5, delay: 0.2 }}
                    className="mb-6 font-serif tracking-[0.2em] text-orange-200/60 uppercase text-sm"
                >
                    Era: The Beginning
                </motion.div>
                
                <motion.h1 
                    className="text-6xl md:text-9xl font-black mb-8 font-serif leading-none tracking-tighter mix-blend-overlay text-[#d4b483]"
                    initial={{ opacity: 0, scale: 0.9, filter: "blur(10px)" }}
                    animate={shouldAnimate ? { opacity: 1, scale: 1, filter: "blur(0px)" } : { opacity: 0, scale: 0.9, filter: "blur(10px)" }}
                    transition={{ duration: 1.5, delay: 0.3 }}
                >
                    ORIGIN
                </motion.h1>

                <div className="text-xl md:text-2xl font-serif text-[#a69580] max-w-2xl mx-auto leading-relaxed">
                    <TypewriterEffect 
                        text="Before the code, there was the idea. A spark in the dark." 
                        className="mb-2"
                        delay={0.8}
                        start={shouldAnimate}
                    />
                    <TypewriterEffect 
                        text="Welcome to the foundation of my journey." 
                        delay={2.8}
                        start={shouldAnimate}
                    />
                </div>
            </div>

            <div className="absolute inset-0 pointer-events-none">
                {[...Array(5)].map((_, i) => (
                    <motion.div
                        key={i}
                        className="absolute w-2 h-2 bg-orange-500 rounded-full blur-[1px]"
                        initial={{ opacity: 0, x: Math.random() * 1000, y: Math.random() * 800 }}
                        animate={{ opacity: [0, 1, 0], y: [null, Math.random() * -100] }}
                        transition={{ duration: 2 + Math.random(), repeat: Infinity, delay: Math.random() }}
                    />
                ))}
            </div>
            
            <motion.div 
                animate={{ y: [0, 10, 0] }}
                transition={{ repeat: Infinity, duration: 2 }}
                className="absolute bottom-12 opacity-50 flex flex-col items-center"
            >
                <span className="font-serif italic text-sm text-[#a69580]">Scroll to evolve</span>
                <ChevronDown className="mx-auto mt-2 text-[#a69580]" />
            </motion.div>
        </section>
    );
};
