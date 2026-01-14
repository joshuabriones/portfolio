import { useRef } from 'react';
import { motion, useTransform, useMotionValue } from 'framer-motion';
import { Flame, Pickaxe, Mountain } from 'lucide-react';
import { SectionLabel } from '../shared/SectionLabel';

export const PathSection = () => {
    const milestones = [
        { year: "Genesis", title: "The First Spark", desc: "Discovered the craft of creation. The first lines of code were like fire.", icon: Flame },
        { year: "Era I", title: "Carving Skills", desc: "Mastering the fundamental tools. HTML and CSS became my hammer and chisel.", icon: Pickaxe },
        { year: "Era II", title: "Building Structures", desc: "Architecting complex systems. React became the mortar for my monuments.", icon: Mountain }
    ];

    return (
        <section className="relative w-screen h-screen overflow-y-auto overflow-x-hidden bg-[#1a1614] text-[#d4b483] flex-shrink-0 no-scrollbar">
            <div className="absolute inset-0 opacity-5 overflow-hidden pointer-events-none">
                 <motion.div animate={{ x: ["0%", "-10%"], y: ["0%", "-5%"] }} transition={{ duration: 20, repeat: Infinity, repeatType: "mirror", ease: "linear" }} className="w-[150%] h-[150%] bg-[url('https://www.transparenttextures.com/patterns/black-scales.png')]" />
            </div>
            <div className="min-h-screen flex flex-col md:flex-row items-center relative py-20 z-10">
                <div className="flex-1 flex flex-col justify-center px-12 md:px-24 h-full md:sticky md:top-0">
                    <SectionLabel text="The Journey" />
                    <motion.h2 className="text-5xl md:text-7xl font-serif font-bold mb-8 text-[#a67c52]" initial={{ x: -50, opacity: 0 }} whileInView={{ x: 0, opacity: 1 }}>THE PATH</motion.h2>
                    <p className="text-xl text-[#8c7b6c] font-serif leading-relaxed max-w-md italic mb-12">"I did not simply walk. I climbed. I fell. I rose again. Each step carved a deeper understanding of the craft."</p>
                    <motion.div animate={{ rotate: 360 }} transition={{ duration: 60, repeat: Infinity, ease: "linear" }} className="relative w-32 h-32 opacity-30">
                        <div className="absolute inset-0 border-2 border-[#a67c52] rounded-full border-dashed" />
                        <div className="absolute inset-2 border border-[#a67c52] rounded-full" />
                        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-1 h-4 bg-[#a67c52]" />
                        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-1 h-4 bg-[#a67c52]" />
                        <div className="absolute left-0 top-1/2 -translate-y-1/2 w-4 h-1 bg-[#a67c52]" />
                        <div className="absolute right-0 top-1/2 -translate-y-1/2 w-4 h-1 bg-[#a67c52]" />
                    </motion.div>
                </div>
                <div className="flex-1 flex flex-col justify-center px-6 md:px-12 relative">
                    <div className="absolute left-8 md:left-[5.5rem] top-10 bottom-10 w-[2px] bg-[#3d3228] hidden md:block">
                        <motion.div initial={{ height: "0%" }} whileInView={{ height: "100%" }} transition={{ duration: 2, ease: "easeOut" }} className="w-full bg-[#a67c52] origin-top" />
                    </div>
                    <div className="space-y-24 relative">
                        {milestones.map((m, i) => {
                            const Icon = m.icon;
                            return (
                                <motion.div key={i} initial={{ opacity: 0, x: 50 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ margin: "-100px" }} transition={{ duration: 0.8, delay: i * 0.2 }} className="relative pl-0 md:pl-32 group">
                                    <div className="hidden md:flex absolute left-[4.5rem] top-1/2 -translate-y-1/2 w-12 h-12 bg-[#1c1917] border border-[#a67c52] rounded-full items-center justify-center z-10 group-hover:scale-110 group-hover:bg-[#a67c52] group-hover:text-[#1c1917] transition-all duration-300 shadow-[0_0_20px_rgba(166,124,82,0.1)]">
                                        <Icon size={20} />
                                    </div>
                                    <div className="bg-[#292524] p-8 border border-[#3d3228] relative overflow-hidden group-hover:border-[#a67c52]/50 transition-colors">
                                        <div className="absolute inset-0 opacity-5 bg-[url('https://www.transparenttextures.com/patterns/wood-pattern.png')] mix-blend-overlay" />
                                        <div className="flex justify-between items-start mb-4 relative z-10">
                                            <span className="text-[#a67c52] font-serif font-bold tracking-widest text-sm uppercase border-b border-[#a67c52]/30 pb-1">{m.year}</span>
                                        </div>
                                        <h3 className="text-3xl font-serif font-bold text-[#e3d5c6] mb-3 group-hover:text-orange-200 transition-colors relative z-10">{m.title}</h3>
                                        <p className="text-[#8c7b6c] font-serif italic leading-relaxed relative z-10">{m.desc}</p>
                                        <div className="absolute -bottom-10 -right-10 w-32 h-32 bg-[#a67c52] opacity-0 group-hover:opacity-10 rounded-full blur-2xl transition-opacity duration-500" />
                                    </div>
                                </motion.div>
                            );
                        })}
                    </div>
                </div>
            </div>
        </section>
    );
};
